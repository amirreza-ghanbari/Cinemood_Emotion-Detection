import cv2
import numpy as np
import time
from tensorflow.keras.models import load_model

# مدل آموزش‌دیده (کنار همین فایل باشه)
model = load_model("mood_model.keras")


# ======================================================================
# بخش اول: Opening
# ======================================================================
W , H = 1000 , 560                 # اندازه‌ی پنجره
FONT = cv2.FONT_HERSHEY_PLAIN
BACKGROUND = (30,20,2)             # آبی نفتی تیره   (BGR)
NEON_BLUE = (165,110,65)            # آبی تیره‌ی نئونی (BGR)
NEON_YELLOW = (50,185,220)          # زرد تیره‌ی نئونی (BGR)
GRAVITY = 10900                     # شتاب سقوط (پیکسل بر ثانیه‌ی مربع)

# پس‌زمینه: آبی نفتی با گوشه‌های کمی تاریک‌تر
bg = np.zeros((H,W,3),np.float32)
bg[:] = BACKGROUND
yy , xx = np.mgrid[0:H,0:W]
dist = np.sqrt(((xx-W/2)/(W/2))**2 + ((yy-H/2)/(H/2))**2)
bg = np.clip(bg*(1.2-0.4*dist[:,:,None]),0,255)


def make_text(text,width_fraction,y_center):
    # اندازه‌ی فونت رو طوری انتخاب می‌کنه که متن به نسبت عرض پنجره جا بشه
    size = cv2.getTextSize(text,FONT,1.0,3)[0]
    scale = W*width_fraction/size[0]
    thick = max(2,int(scale*1.6))
    total , height = cv2.getTextSize(text,FONT,scale,thick)[0]
    x0 = (W-total)//2
    xs = [x0 + cv2.getTextSize(text[:i],FONT,scale,thick)[0][0] for i in range(len(text))]
    return {"text":text,"xs":xs,"base_y":int(y_center+height/2),
            "scale":scale,"thick":thick,"y_center":y_center}


def draw_letters(T,ys):
    # هر حرف توی ارتفاع خودش کشیده میشه (برای افتادن حرف‌ها)
    core = np.zeros((H,W,3),np.uint8)
    for i,ch in enumerate(T["text"]):
        if ch != " ":
            cv2.putText(core,ch,(T["xs"][i],int(ys[i])),FONT,T["scale"],NEON_BLUE,T["thick"],cv2.LINE_AA)
    return core


def blur_fast(layer,sigma):
    # محو کردن سریع: تصویر رو کوچیک می‌کنیم، محو می‌کنیم و دوباره بزرگ می‌کنیم
    small = cv2.resize(layer,(W//4,H//4),interpolation=cv2.INTER_AREA)
    small = cv2.GaussianBlur(small,(0,0),sigma/4)
    return cv2.resize(small,(W,H),interpolation=cv2.INTER_LINEAR)


def make_light(core,strength=1.6):
    # افکت نئونی: خود متن + هاله‌ی نور دورش
    glow = blur_fast(core,10)
    return core.astype(np.float32) + glow.astype(np.float32)*strength


def ball_layer(x,y):
    layer = np.zeros((H,W,3),np.uint8)
    cv2.circle(layer,(int(x),int(y)),22,NEON_YELLOW,-1,cv2.LINE_AA)
    glow = blur_fast(layer,16)
    return layer.astype(np.float32) + glow.astype(np.float32)*1.6


def show(frame):
    cv2.imshow("result",np.clip(frame,0,255).astype(np.uint8))
    return cv2.waitKey(1) & 0xFF


def make_shards(light,hit_x,hit_y):
    # شکستن متن به تکه‌های شیشه: هر پیکسل به نزدیک‌ترین نقطه‌ی تصادفی میرسه
    ys , xs = np.nonzero(light.max(axis=2) > 3)
    pts = np.stack([xs,ys],axis=1).astype(np.float32)

    seeds = []
    for i in range(35):
        seeds.append([np.random.uniform(xs.min(),xs.max()) , np.random.uniform(ys.min(),ys.max())])
    for i in range(35):                       # تکه‌های ریزتر نزدیک محل برخورد
        seeds.append([np.random.normal(hit_x,70) , np.random.normal(hit_y,25)])
    seeds = np.array(seeds,dtype=np.float32)

    owner = np.zeros(len(pts),dtype=np.int32)
    for s in range(0,len(pts),20000):
        d = ((pts[s:s+20000,None,:]-seeds[None,:,:])**2).sum(axis=2)
        owner[s:s+20000] = d.argmin(axis=1)

    shards = []
    for k in range(len(seeds)):
        sel = owner == k
        if sel.sum() < 20:
            continue
        sx = xs[sel]
        sy = ys[sel]
        x0 , x1 = sx.min() , sx.max()+1
        y0 , y1 = sy.min() , sy.max()+1
        patch = np.zeros((y1-y0,x1-x0,3),np.float32)
        patch[sy-y0,sx-x0] = light[sy,sx]

        cx = (x0+x1)/2
        cy = (y0+y1)/2
        dx = cx-hit_x
        dy = cy-hit_y
        d = max(np.hypot(dx,dy),1)
        speed = np.random.uniform(150,380)
        shards.append({"patch":patch,"cx":cx,"cy":cy,
                       "vx":dx/d*speed,
                       "vy":dy/d*speed*0.4 - np.random.uniform(120,320),
                       "w":np.random.uniform(-260,260)})
    return shards


def draw_shard(frame,s,tau):
    cx = s["cx"] + s["vx"]*tau
    cy = s["cy"] + s["vy"]*tau + 0.5*GRAVITY*tau*tau
    patch = s["patch"]
    ph , pw = patch.shape[:2]
    d = int(np.hypot(ph,pw)) + 2
    if cy-d/2 > H or cx+d/2 < 0 or cx-d/2 > W:
        return                                  # از کادر خارج شده

    M = cv2.getRotationMatrix2D((pw/2,ph/2),s["w"]*tau,1.0)
    M[0,2] += d/2 - pw/2
    M[1,2] += d/2 - ph/2
    rot = cv2.warpAffine(patch,M,(d,d))

    x0 = int(cx-d/2)
    y0 = int(cy-d/2)
    X0 , Y0 = max(x0,0) , max(y0,0)
    X1 , Y1 = min(x0+d,W) , min(y0+d,H)
    if X0 >= X1 or Y0 >= Y1:
        return
    frame[Y0:Y1,X0:X1] += rot[Y0-y0:Y1-y0 , X0-x0:X1-x0]


def play_scene(text,width_fraction,y_center):
    # حرف‌ها میفتن ← گوی میاد ← متن شیشه‌ای میشکنه ← همه میریزن پایین
    T = make_text(text,width_fraction,y_center)
    n = len(text)
    hit_x = W//2 + 70
    hit_y = y_center
    ball_x0 = W//2 - 130

    t_land = 0.3 + (n-1)*0.05 + 0.5       # زمان نشستن آخرین حرف
    t_launch = t_land + 0.35              # شروع پرتاب گوی
    t_hit = t_launch + 0.6                # لحظه‌ی برخورد
    t_end = t_hit + 1.5

    final_ys = [T["base_y"]]*n
    shards = None
    t0 = time.perf_counter()

    while True:
        t = time.perf_counter() - t0
        if t > t_end:
            return True

        if t < t_hit:
            # حرف‌ها در حال افتادن (یا نشسته)
            ys = []
            for i in range(n):
                p = min(max((t-0.3-i*0.05)/0.5,0),1)
                ys.append(T["base_y"] - (T["base_y"]+80)*(1-p*p))
            core = draw_letters(T,ys)
            alpha = core.max(axis=2).astype(np.float32)/255

            frame = bg.copy()
            if t >= t_launch:                 # گوی از پایین، پشت متن، میره بالا
                p = (t-t_launch)/0.6
                bx = ball_x0 + (hit_x-ball_x0)*p
                by = (H+40) + (hit_y-(H+40))*p
                frame += ball_layer(bx,by)*(1-alpha[:,:,None])
            frame += make_light(core)
        else:
            # بعد از برخورد: متن خرد میشه و گوی میفته پایین
            if shards is None:
                light_full = make_light(draw_letters(T,final_ys))
                shards = make_shards(light_full,hit_x,hit_y)
            tau = t - t_hit
            frame = bg.copy()
            for s in shards:
                draw_shard(frame,s,tau)
            by = hit_y + 60*tau + 0.5*GRAVITY*tau*tau
            if by < H+60:
                frame += ball_layer(hit_x-80*tau,by)

        key = show(frame)
        if key == 27 or key == ord("q"):
            return False


# ----------------------------------------------------------------------
# صحنه‌ی آخر: بعد از Enter ، از دو طرف ENTER دست درمیاد،
# Press و button رو میگیره و میبره تو خودش، سرش رو میخارونه و بای‌بای میکنه
# ----------------------------------------------------------------------
GB_REACH = 0.7        # طول زمان دراز شدن دست‌ها
GB_PULL0 = 0.85       # شروع کشیدن کلمه‌ها
GB_PULL1 = 1.95       # تموم شدن بلعیدن کلمه‌ها
GB_SCRATCH = 2.75     # شروع سر خاروندن
GB_WAVE = 5.0         # شروع بای‌بای
GB_FADE0 = 7.6        # شروع محو شدن
GB_FADE = 0.9         # طول محو شدن
GB_END = GB_FADE0 + GB_FADE
RIGHT_DELAY = 0.1     # دست راست کمی دیرتر از دست چپ حرکت میکنه


def ease(x):
    x = min(max(x,0.0),1.0)
    return x*x*(3-2*x)


def mix(a,b,x):
    return a + (b-a)*x


def p16(p):
    return (int(round(p[0]*16)),int(round(p[1]*16)))


def dot16(img,p,r,color):
    cv2.circle(img,p16(p),int(round(r*16)),color,-1,cv2.LINE_AA,4)


def stroke(img,a,b,w,color):
    cv2.line(img,p16(a),p16(b),color,max(1,int(round(w))),cv2.LINE_AA,4)


def draw_hand(core,P,theta,o,sc,side):
    # دست کارتونی: کف دست + چهار انگشت + شست
    # theta: جهت انگشت‌ها ، o: باز بودن (0 = مشت ، 1 = کاملا باز) ، sc: اندازه
    P = np.asarray(P,np.float32)
    d = np.array([np.cos(theta),np.sin(theta)],np.float32)
    perp = np.array([-d[1],d[0]],np.float32)
    palm = P + d*10*sc
    dot16(core,palm,14*sc,NEON_YELLOW)
    for j in range(4):
        base = palm + perp*(j-1.5)*7.5*sc + d*6*sc
        ang = theta + (j-1.5)*0.30*o
        length = (15 + (4 if j in (1,2) else 0))*sc*(0.45+0.55*o)
        tip = base + np.array([np.cos(ang),np.sin(ang)],np.float32)*length
        stroke(core,base,tip,6.5*sc,NEON_YELLOW)
        dot16(core,tip,3.3*sc,NEON_YELLOW)
    tb = palm + perp*(-side)*11*sc
    ang = theta + (-side)*(0.9+0.5*o)
    tt = tb + np.array([np.cos(ang),np.sin(ang)],np.float32)*13*sc
    stroke(core,tb,tt,7*sc,NEON_YELLOW)
    dot16(core,tt,3.6*sc,NEON_YELLOW)


def draw_arm(core,S,P,side,sc,bend=0.25):
    # دست نرم و خمیده (منحنی بزیه) از شونه تا مچ ، آرنج به سمت بیرون/پایین خم میشه
    S = np.array(S,np.float32)
    P = np.array(P,np.float32)
    v = P - S
    d = float(np.hypot(v[0],v[1]))
    if d < 1:
        return
    u = v/d
    pref = np.array([side,0.35],np.float32)
    pref /= np.linalg.norm(pref)
    n = pref - (pref@u)*u
    nn = float(np.linalg.norm(n))
    n = n/nn if nn > 1e-3 else np.array([0,1],np.float32)
    C = (S+P)/2 + n*bend*d*2
    k = np.linspace(0,1,20)[:,None]
    pts = (1-k)**2*S + 2*k*(1-k)*C + k**2*P
    cv2.polylines(core,[np.round(pts*16).astype(np.int32)],False,NEON_YELLOW,
                  max(2,int(round(9*sc))),cv2.LINE_AA,4)


def word_bounds(T):
    # برای هر کلمه: (اندیس شروع ، اندیس پایان ، x چپ ، x راست)
    text = T["text"]
    out = []
    i = 0
    for w in text.split(" "):
        a , b = i , i+len(w)
        i = b+1
        x0 = T["xs"][a]
        x1 = T["xs"][0] + cv2.getTextSize(text[:b],FONT,T["scale"],T["thick"])[0][0]
        out.append((a,b,x0,x1))
    return out


def draw_word(T,a,b):
    layer = np.zeros((H,W,3),np.uint8)
    for i in range(a,b):
        cv2.putText(layer,T["text"][i],(T["xs"][i],T["base_y"]),FONT,T["scale"],NEON_BLUE,T["thick"],cv2.LINE_AA)
    return layer


def build_layout(T):
    b = word_bounds(T)                      # Press , ENTER , button
    cy = T["y_center"]
    EL , ER = b[1][2] , b[1][3]
    cxE = (EL+ER)/2
    aE = (ER-EL)/2                          # نصف عرض ENTER
    L = {"cy":cy,"cxE":cxE,"aE":aE,"aS":38.0,"aV":aE+55,
         "layers":[draw_word(T,w[0],w[1]) for w in b],
         "cx":[(w[2]+w[3])/2 for w in b]}
    # فاصله‌ی مرکز هر کلمه از مرکز ENTER و نصف عرضش (به سمت بیرون مثبته)
    L["word"] = {-1:(cxE-(b[0][2]+b[0][3])/2 , (b[0][3]-b[0][2])/2),
                  1:((b[2][2]+b[2][3])/2-cxE , (b[2][3]-b[2][2])/2)}
    return L


def word_state(tt,a_c):
    # کلمه به سمت مرکز ENTER کشیده میشه، کوچیک میشه و محو میشه
    q = ease((tt-GB_PULL0)/(GB_PULL1-GB_PULL0))
    center_a = a_c*(1-q)
    s = 1 - ease((q-0.55)/0.45)
    fade = 1 - ease((q-0.75)/0.25)
    return q , center_a , s , fade


def scratch_pose(t,side,L):
    # دست‌ها بالای سر ، انگشت‌ها رو به پایین و جلو عقب (یکی در میره یکی بیرون)
    ph = 14*t + (np.pi if side > 0 else 0)
    return np.array([L["aS"] + 9*np.sin(ph) , L["cy"]-46 + 3*np.sin(2*ph) ,
                     1.1 + 0.15*np.sin(ph+1.0) , 0.55 , 1.0])


def wave_pose(t,side,L):
    # دست‌ها بالا و باز ، کف دست چپ و راست میره
    ph = 11*t
    return np.array([L["aV"] + 7*np.sin(ph) , L["cy"]-90 ,
                     -np.pi/2 + 0.5*np.sin(ph) , 1.0 , 1.0])


def hand_pose(t,side,L):
    # خروجی: (فاصله از مرکز به بیرون ، y ، زاویه ، بازبودن ، اندازه)  برای سمت چپ؛ سمت راست آینه‌ایه
    tt = t - (RIGHT_DELAY if side > 0 else 0.0)
    aE , cy = L["aE"] , L["cy"]
    a_c , hw = L["word"][side]

    if tt < GB_PULL0:                                       # دراز شدن به سمت کلمه
        e = ease(tt/GB_REACH)
        a = mix(aE,a_c+hw+14,e)
        o = (0.3+0.7*ease(tt/0.5)) * (1-ease((tt-0.55)/0.25))
        return np.array([a,cy,np.pi,o,0.35+0.65*e])

    if tt < GB_PULL1:                                       # مشت بسته ، کلمه رو میکشه تو
        q , ca , s , fade = word_state(tt,a_c)
        a = max(ca + s*hw + 14 , aE+14)
        return np.array([a,cy,np.pi,0.0,1.0])

    rest = np.array([aE+14,cy,np.pi,0.0,1.0])
    sp = scratch_pose(t,side,L)
    if tt < GB_SCRATCH:                                     # دست‌ها میرن بالای سر
        e = ease((tt-GB_PULL1-0.15)/(GB_SCRATCH-GB_PULL1-0.15))
        return rest*(1-e) + sp*e
    if tt < GB_WAVE:                                        # سر خاروندن
        return sp
    wp = wave_pose(t,side,L)
    if tt < GB_WAVE+0.6:                                    # رفتن به حالت بای‌بای
        e = ease((tt-GB_WAVE)/0.6)
        return sp*(1-e) + wp*e
    return wp                                               # بای‌بای


def render_goodbye(t,L):
    cy , cxE = L["cy"] , L["cxE"]
    core = np.zeros((H,W,3),np.uint8)

    # Press (چپ) و button (راست)
    for side,idx in ((-1,0),(1,2)):
        a_c , hw = L["word"][side]
        tt = t - (RIGHT_DELAY if side > 0 else 0.0)
        q , ca , s , fade = word_state(tt,a_c)
        if s > 0.03 and fade > 0.02:
            cx0 = L["cx"][idx]
            M = cv2.getRotationMatrix2D((cx0,cy),0,s)
            M[0,2] += (cxE+side*ca) - cx0
            w = cv2.warpAffine(L["layers"][idx],M,(W,H))
            core = np.maximum(core,(w*fade).astype(np.uint8))

    # ENTER: موقع قورت دادن کمی باد میکنه ، موقع خاروندن کمی کج و راست میشه
    bump = 0.0
    for side in (-1,1):
        d = RIGHT_DELAY if side > 0 else 0.0
        bump += np.sin(np.pi*min(max((t-d-(GB_PULL1-0.3))/0.4,0),1))
    env = ease((t-GB_SCRATCH)/0.3) * (1-ease((t-(GB_WAVE-0.3))/0.3))
    angle = 4*np.sin(9*t)*env
    M = cv2.getRotationMatrix2D((cxE,cy),angle,1+0.12*bump)
    core = np.maximum(core,cv2.warpAffine(L["layers"][1],M,(W,H)))

    # دست‌ها (روی همه چیز)
    for side in (-1,1):
        a , y , th , o , sc = hand_pose(t,side,L)
        x = cxE + side*a
        if side > 0:
            th = np.pi - th                                 # آینه برای دست راست
        draw_arm(core,(cxE+side*L["aE"],cy),(x,y),side,sc)
        draw_hand(core,(x,y),th,o,sc,side)

    frame = bg + make_light(core,1.6)
    return frame * (1-ease((t-GB_FADE0)/GB_FADE))


def play_goodbye(T):
    L = build_layout(T)
    t0 = time.perf_counter()
    while True:
        t = time.perf_counter() - t0
        if t > GB_END:
            return True
        key = show(render_goodbye(t,L))
        if key == 27 or key == ord("q"):
            return False


def wait_for_enter():
    T = make_text("Press ENTER button",0.5,H//2)
    core = draw_letters(T,[T["base_y"]]*len(T["text"]))
    t0 = time.perf_counter()

    while True:
        t = time.perf_counter() - t0
        pulse = 1.0 + 0.3*np.sin(t*4)                       # چشمک‌زدن ملایم نور
        fade = min(t/0.6,1.0)
        frame = bg + make_light(core,1.6*pulse)*fade
        key = show(frame)

        if key == 13 or key == 10:                          # Enter
            return play_goodbye(T)                          # دست‌ها درمیان و بای‌بای میکنن
        if key == 27 or key == ord("q"):
            return False


def play_intro():
    cv2.namedWindow("result")
    if not play_scene("WELCOME TO Cinemood",0.8,int(H*0.2)):
        return False
    if not play_scene("Let me guess your feeling",0.78,H//2):
        return False
    return wait_for_enter()


# ======================================================================
# بخش دوم: تشخیص زنده‌ی حال با وبکم (بعد از زدن Enter اجرا میشه)
# ======================================================================
started = play_intro()

classes = ["angry","happy","neutral","sad","surprise"]
face_detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

if started:
    cap = cv2.VideoCapture(0)    # اگه وبکم باز نشد، 0 رو 1 کن
else:
    cap = cv2.VideoCapture()     # کاربر با Esc یا q از opening خارج شد: وبکم روشن نمیشه

while cap.isOpened():
    ret , frame = cap.read()
    if not ret:
        break

    frame = cv2.flip(frame,1)
    gray = cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY)

    # پیدا کردن چهره‌ها
    faces = face_detector.detectMultiScale(gray,1.1,5,minSize=(80,80))

    if len(faces) > 0:
        # انتخاب بزرگ‌ترین چهره
        areas = [w*h for (x,y,w,h) in faces]
        x , y , w , h = faces[np.argmax(areas)]

        # کمی حاشیه برای اینکه چونه بریده نشه
        x1 = max(x-int(w*0.1),0)
        x2 = min(x+w+int(w*0.1),gray.shape[1])
        y2 = min(y+h+int(h*0.15),gray.shape[0])

        # برش چهره و آماده کردن برای مدل
        face = gray[y:y2 , x1:x2]
        face = cv2.resize(face,(48,48),interpolation=cv2.INTER_AREA)
        face = face.astype("float")/255
        face = face.reshape(1,48,48,1)

        # پیش‌بینی حال و درصد
        pred = model.predict(face,verbose=0)[0]
        best = np.argmax(pred)
        text = classes[best] + " " + str(round(pred[best]*100,1)) + "%"

        cv2.rectangle(frame,(x1,y),(x2,y2),(0,0,255),3)
        cv2.putText(frame,text,(x1,y-10),cv2.FONT_HERSHEY_PLAIN,2,(0,0,255),2)

        # درصد هر پنج حال در گوشه‌ی تصویر
        for i in range(5):
            line = classes[i] + ": " + str(round(pred[i]*100,1)) + "%"
            cv2.putText(frame,line,(10,30+i*25),cv2.FONT_HERSHEY_PLAIN,1.5,(0,0,255),2)

    cv2.imshow("result",frame)
    if cv2.waitKey(1) & 0xFF==ord("q"):
        break

cap.release()
cv2.destroyAllWindows()
