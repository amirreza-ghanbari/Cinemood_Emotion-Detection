<div align="center">

# 🎬 Cinemood


</div>

<div dir="rtl">

## 📖 معرفی پروژه

پروژه‌ی **Cinemood**&rlm; یک چالش گروهی است که از دو حوزه‌ی اصلی **توسعه وب** و **هوش مصنوعی** تشکیل شده است. هدف نهایی این پروژه این است که با شناسایی حال و احساسات کاربر، فیلم‌ها و سریال‌هایی متناسب با وضعیت احساسی او پیشنهاد دهد.

این پروژه شامل **بخش هوش مصنوعی (تشخیص احساسات)** است و دو قابلیت دارد:

| قابلیت | ورودی | مدل | دیتاست |
|---|---|---|---|
| 🙂 تشخیص احساس از چهره | وب‌کم (زنده) یا آپلود تصویر | شبکه‌ی عصبی کانولوشنی روی تصویر خاکستری ۴۸×۴۸ | [FER-2013](https://www.kaggle.com/datasets/ananthu017/emotion-detection-fer) |
| 🎙️ تشخیص احساس از صدا | آپلود فایل صوتی | شبکه‌ی عصبی کانولوشنی روی اسپکتروگرام (به‌علاوه‌ی جنگل تصادفی برای مقایسه) | [ShEMO](https://github.com/mansourehk/ShEMO) |

> بخش‌های مربوط به توسعه وب و سایر قابلیت‌ها را سایر اعضای گروه پیاده‌سازی کرده‌اند و پس از تکمیل پروژه، مستندات آن‌ها هم به این فایل اضافه خواهد شد.

</div>

---

<div dir="rtl">

##  احساسات قابل تشخیص

هر دو مدل، پنج حالت زیر را تشخیص می‌دهند:

| برچسب | معنی |
|---|---|
| `angry`&rlm; | خشم 😠 |
| `happy`&rlm; | شادی 😄 |
| `neutral`&rlm; | خنثی 😐 |
| `sad`&rlm; | غم 😢 |
| `surprise`&rlm; | شگفتی 😲 |

دو حالت «disgust» و «fear» از دیتاست چهره حذف شده‌اند. در دیتاست صدا هم حالت «fear» به‌دلیل تعداد بسیار کم نمونه (حدود ۳۸ نمونه) کنار گذاشته شده است.

</div>

---

<div dir="rtl">

##  ۱. تشخیص احساس از چهره

### روش‌های دریافت ورودی

- **وب‌کم (زنده):** تصویر زنده‌ی کاربر گرفته می‌شود و احساس او تحلیل می‌شود.
- **آپلود تصویر:** کاربر یک عکس از چهره‌ی خود آپلود می‌کند.

### نحوه‌ی کار

1. **تشخیص چهره:** با الگوریتم Haar Cascade در کتابخانه‌ی OpenCV&rlm;، بزرگ‌ترین چهره‌ی داخل تصویر پیدا می‌شود. اگر چهره‌ای پیدا نشود، سیستم خطا می‌دهد و از کاربر می‌خواهد تصویر چهره‌ی خود را ارسال کند.
2. **پیش‌پردازش:** چهره با کمی حاشیه (تا چانه بریده نشود) برش می‌خورد، به تصویر خاکستری تبدیل می‌شود، به اندازه‌ی ۴۸×۴۸ درمی‌آید و مقدار پیکسل‌ها به بازه‌ی ۰ تا ۱ نرمال می‌شود.
3. **پیش‌بینی:** مدل، احتمال هر پنج احساس را برمی‌گرداند و احساسی که بیشترین احتمال را دارد، همراه با درصد اطمینان نمایش داده می‌شود.

### معماری مدل

</div>

<div dir="ltr">

```
Input (48x48x1)
|- Conv2D(256, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.3)
|- Conv2D(128, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.3)
|- Conv2D(64,  3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.3)
|- Flatten
|- Dense(64, ReLU) -> Dropout(0.3)
`- Dense(5, Softmax)
```

</div>

<div dir="rtl">


- بهینه‌ساز: Adam&rlm; و تابع خطا: sparse_categorical_crossentropy&rlm;
- آموزش با EarlyStopping&rlm; (پایش val_loss&rlm;، صبر ۳ دوره و بازگرداندن بهترین وزن‌ها)
- ۱۰٪ از داده‌ی آموزش (به‌صورت طبقه‌بندی‌شده) برای اعتبارسنجی جدا می‌شود و داده‌ی آزمون دست‌نخورده می‌ماند.

### نتیجه

| معیار | مقدار |
|---|---|
| دقت روی داده‌ی آزمون (۶٬۰۴۳ تصویر) | حدود ۶۵٫۷٪ |

### داده‌ها

| بخش | تعداد تصاویر |
|---|---|
| آموزش (پس از حذف دو کلاس) | ۲۴٬۱۷۶ |
| آزمون | ۶٬۰۴۳ |

توزیع کلاس‌ها در داده‌ی آموزش:

| کلاس | تعداد |
|---|---|
| `happy`&rlm; | ۷٬۲۱۵ |
| `neutral`&rlm; | ۴٬۹۶۵ |
| `sad`&rlm; | ۴٬۸۳۰ |
| `angry`&rlm; | ۳٬۹۹۵ |
| `surprise`&rlm; | ۳٬۱۷۱ |

>  در نوت‌بوک برای مقایسه، مدل آماده‌ی Hugging Face با نام `prithivMLmods/Facial-Emotion-Detection-SigLIP2`&rlm; هم آزمایش شده است. این بخش اختیاری است و برای اجرای آن باید کتابخانه‌ی transformers&rlm; را جداگانه نصب کنید (در فایل requirements.txt&rlm; نیست).

</div>

---

<div dir="rtl">

##  ۲. تشخیص احساس از صدا

کاربر فایل صوتی خود (با فرمت wav&rlm;) را از طریق رابط کاربری آپلود می‌کند و سیستم، احساس موجود در صدا را تخمین می‌زند.

### برچسب‌ها در ShEMO

در دیتاست ShEMO&rlm; احساس در **نام فایل** قرار دارد، نه نام پوشه. برای مثال در فایلی به نام `F01A01.wav`&rlm; معنی هر بخش این است:

| بخش | معنی |
|---|---|
| `F`&rlm; | جنسیت گوینده (F&rlm; زن، M&rlm; مرد) |
| `01`&rlm; | شماره‌ی گوینده |
| `A`&rlm; | احساس (برچسب مدل) |
| `01`&rlm; | شماره‌ی جمله |

حروف احساس: `A`&rlm; خشم، `H`&rlm; شادی، `N`&rlm; خنثی، `S`&rlm; غم، `W`&rlm; شگفتی، `F`&rlm; ترس

پس از حذف حالت ترس، **۲٬۹۶۲ فایل** از **۸۷ گوینده** باقی می‌ماند:

| احساس | تعداد فایل |
|---|---|
| `angry`&rlm; | ۱٬۰۵۹ |
| `neutral`&rlm; | ۱٬۰۲۸ |
| `sad`&rlm; | ۴۴۹ |
| `surprise`&rlm; | ۲۲۵ |
| `happy`&rlm; | ۲۰۱ |

این دیتاست **نامتوازن** است و همین موضوع روی دقت کلاس‌های کم‌نمونه (`happy`&rlm; و `surprise`&rlm;) اثر می‌گذارد.

### رویکرد الف: جنگل تصادفی (Random Forest)

از هر فایل صوتی ۵۲ ویژگی استخراج می‌شود: میانگین و انحراف معیار ۲۰ ضریب MFCC&rlm;، به‌علاوه‌ی میانگین و انحراف معیار انرژی (RMS)&rlm;، مرکز طیف، پهنای باند طیف، Rolloff&rlm;، نرخ عبور از صفر و فرکانس پایه (Pitch)&rlm;. سپس یک جنگل تصادفی با ۳۰۰ درخت و وزن‌دهی متعادل کلاس‌ها آموزش داده می‌شود.

داده‌ها **بر اساس گوینده** به آموزش و آزمون تقسیم شده‌اند، یعنی هیچ گوینده‌ای در هر دو بخش نیست. بنابراین این نتیجه توانایی مدل روی **افراد جدید** را می‌سنجد.

| معیار | مقدار |
|---|---|
| دقت روی داده‌ی آزمون (۵۲۸ فایل از گوینده‌های جدید) | حدود ۶۴٪ |

تشخیص `angry`&rlm; و `neutral`&rlm; نسبتاً خوب است ، اما `happy`&rlm; و `surprise`&rlm; به‌دلیل کمبود نمونه به‌سختی تشخیص داده می‌شوند.

### رویکرد ب: شبکه‌ی عصبی کانولوشنی روی اسپکتروگرام

1. هر فایل صوتی به اسپکتروگرام مل (بر حسب دسی‌بل) تبدیل و به‌صورت تصویر بدون محور ذخیره می‌شود.
2. تصاویر به اندازه‌ی ۱۲۸×۱۲۸ با سه کانال رنگی درمی‌آیند و نرمال می‌شوند.
3. یک شبکه‌ی عصبی کانولوشنی کوچک آموزش داده می‌شود:

</div>

<div dir="ltr">

```
Input (128x128x3)
|- Conv2D(32, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.4)
|- Conv2D(20, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.4)
|- Flatten
|- Dense(32, ReLU) -> Dropout(0.4)
`- Dense(5, Softmax)
```

</div>

<div dir="rtl">


- تقسیم داده: ۸۰٪ آموزش و ۲۰٪ آزمون (طبقه‌بندی‌شده)
- آموزش با EarlyStopping&rlm; و صبر ۳ دوره

| معیار | مقدار |
|---|---|
| دقت روی داده‌ی آزمون | حدود ۶۹٫۱٪ |

> ⚠️ **نکته‌ی مهم:** در این رویکرد تقسیم داده به‌صورت تصادفی انجام شده، نه بر اساس گوینده. پس ممکن است فایل‌های یک گوینده هم در آموزش و هم در آزمون باشند و این دقت با دقت جنگل تصادفی **قابل مقایسه‌ی مستقیم نیست**. همچنین از همین داده‌ی آزمون برای اعتبارسنجی هم استفاده شده است.

</div>

---

<div dir="rtl">

## 📁 ساختار پیشنهادی پروژه

</div>

<div dir="ltr">


```
Cinemood-emotion-detection/
├── face-photo
├──fer2013
│   ├── test
│   └── train
├── spectrograms
├── app.py
├── live_mood_intro.py
├── mood_model.keras
├── new_spectrogram.png
├── requirements.txt
├── sinmod.zip
├── voice_model.keras
├── پردازش تصویر.ipynb   
└── پردازش صدا.ipynb

README.md
```



</div>

<div dir="rtl">

> این ساختار را با ساختار واقعی مخزن خودتان تطبیق دهید.

---

## ⚙️ نصب و اجرا

### پیش‌نیازها

- پایتون نسخه‌ی ۳.۱۰ یا بالاتر
- (اختیاری) وب‌کم برای تشخیص زنده

</div>

<div dir="rtl">

> اگر هنگام کار با فایل‌های صوتی به خطای مربوط به soundfile&rlm; برخوردید، آن را جداگانه نصب کنید.

### ۳. اجرای برنامه

</div>

<div dir="ltr">

```bash
python app.py
```

</div>

<div dir="rtl">

سپس آدرسی را که Flask&rlm; در ترمینال نشان می‌دهد (معمولاً `http://127.0.0.1:5000`&rlm;) در مرورگر باز کنید و از رابط کاربری برای تشخیص احساس از چهره یا صدا استفاده کنید.

</div>

---

<div dir="rtl">

## 🧪 آموزش دوباره‌ی مدل‌ها

برای آموزش مدل‌ها از نوت‌بوک‌ها استفاده کنید. ابتدا دیتاست‌ها را دانلود کنید:

| دیتاست | لینک | کاربرد |
|---|---|---|
| FER-2013 | [Kaggle](https://www.kaggle.com/datasets/ananthu017/emotion-detection-fer) | مدل چهره |
| ShEMO | [GitHub](https://github.com/mansourehk/ShEMO) | مدل صدا |

**مدل چهره:** فایل زیپ دیتاست را کنار نوت‌بوک قرار دهید (در نوت‌بوک با نام `sinmod.zip`&rlm; فرض شده است) تا در پوشه‌ی `fer2013`&rlm; استخراج شود. ساختار موردنیاز پوشه‌ها `fer2013/train/<emotion>/`&rlm; و `fer2013/test/<emotion>/`&rlm; است. خروجی آموزش فایل `mood_model.keras`&rlm; است.

**مدل صدا:** فایل‌های wav&rlm; را در پوشه‌های `voices/female/`&rlm; و `voices/male/`&rlm; قرار دهید. خروجی آموزش فایل `voice_model.keras`&rlm; است.

</div>

---

<div dir="rtl">

##  چشم‌انداز و کارهای آینده

- ادغام رابط‌های کاربری فعلی (که نسخه‌ی اولیه هستند) با طراحی نهایی و یکپارچه‌ی Cinemood&rlm;
- اتصال خروجی تشخیص احساس به سیستم پیشنهاد فیلم و سریال
- بهبود دقت کلاس‌های کم‌نمونه‌ی صدا (`happy`&rlm; و `surprise`&rlm;) با افزایش داده
- ارزیابی مدل کانولوشنی صدا با تقسیم بر اساس گوینده، برای مقایسه‌ی منصفانه با جنگل تصادفی

---

##  منابع

- **FER-2013:** [Emotion Detection FER در Kaggle](https://www.kaggle.com/datasets/ananthu017/emotion-detection-fer)
- **ShEMO:** [پایگاه داده‌ی احساس گفتار فارسی](https://github.com/mansourehk/ShEMO)

</div>

---
---

<div dir="ltr">

# English Version

## 📖 About the Project

**Cinemood** is a group project made up of two main areas: **web development** and **artificial intelligence**. Its final goal is to recommend movies and TV series that match the user's mood and emotions.

This project includes the **AI part (emotion detection)**, which provides two features:

| Feature | Input | Model | Dataset |
|---|---|---|---|
| 🙂 Facial emotion detection | Webcam (live) or image upload | Convolutional neural network (CNN) on 48×48 grayscale images | [FER-2013](https://www.kaggle.com/datasets/ananthu017/emotion-detection-fer) |
| 🎙️ Speech emotion recognition | Audio file upload | CNN on spectrograms (plus a Random Forest for comparison) | [ShEMO](https://github.com/mansourehk/ShEMO) |

> The web development parts and the other features were implemented by the other members of the team. Their documentation will be added to this file once the project is complete.

---

##  Detectable Emotions

Both models recognize the following five emotions:

| Label | Meaning |
|---|---|
| `angry` | Anger 😠 |
| `happy` | Happiness 😄 |
| `neutral` | Neutral 😐 |
| `sad` | Sadness 😢 |
| `surprise` | Surprise 😲 |

The `disgust` and `fear` classes were removed from the facial dataset. In the speech dataset, `fear` was also dropped because it has very few samples (about 38).

---

##  1. Facial Emotion Detection

### Input Methods

- **Webcam (live):** a live image of the user is captured and the emotion is analyzed.
- **Image upload:** the user uploads a photo of their face.

### How It Works

1. **Face detection:** the largest face in the image is found using the Haar Cascade algorithm in OpenCV. If no face is found, the system returns an error asking the user to submit an image of their face.
2. **Preprocessing:** the face is cropped with a small margin (so the chin is not cut off), converted to grayscale, resized to 48×48, and the pixel values are normalized to the range 0–1.
3. **Prediction:** the model outputs a probability for each of the five emotions, and the emotion with the highest probability is shown together with its confidence.

### Model Architecture

```
Input (48x48x1)
|- Conv2D(256, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.3)
|- Conv2D(128, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.3)
|- Conv2D(64,  3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.3)
|- Flatten
|- Dense(64, ReLU) -> Dropout(0.3)
`- Dense(5, Softmax)
```

- Optimizer: `Adam`, loss: `sparse_categorical_crossentropy`
- Training uses `EarlyStopping` (monitoring `val_loss`, patience of 3 epochs, restoring the best weights)
- 10% of the training data is held out (stratified) for validation, and the test set is left untouched.

### Result

| Metric | Value |
|---|---|
| Accuracy on the test set (6,043 images) | about 65.7% |

### Data

| Split | Number of images |
|---|---|
| Train (after removing two classes) | 24,176 |
| Test | 6,043 |

Class distribution in the training data:

| Class | Count |
|---|---|
| `happy` | 7,215 |
| `neutral` | 4,965 |
| `sad` | 4,830 |
| `angry` | 3,995 |
| `surprise` | 3,171 |

>  For comparison, the notebook also tries the pretrained Hugging Face model `prithivMLmods/Facial-Emotion-Detection-SigLIP2`. This part is optional, and to run it you need to install the `transformers` library separately (it is not in `requirements.txt`).

---

##  2. Speech Emotion Recognition

The user uploads an audio file (`.wav`) through the user interface, and the system estimates the emotion present in the voice.

### Labels in ShEMO

In the ShEMO dataset, the emotion is stored in the **file name**, not in the folder name. For example, for a file named `F01A01.wav`:

| Part | Meaning |
|---|---|
| `F` | Speaker gender (`F` = female, `M` = male) |
| `01` | Speaker number |
| `A` | Emotion (the model's label) |
| `01` | Sentence number |

Emotion letters: `A` anger, `H` happiness, `N` neutral, `S` sadness, `W` surprise, `F` fear

After removing `fear`, **2,962 files** from **87 speakers** remain:

| Emotion | Number of files |
|---|---|
| `angry` | 1,059 |
| `neutral` | 1,028 |
| `sad` | 449 |
| `surprise` | 225 |
| `happy` | 201 |

The dataset is **imbalanced**, which affects accuracy on the under-represented classes (`happy` and `surprise`).

### Approach A: Random Forest

52 features are extracted from each audio file: the mean and standard deviation of 20 MFCC coefficients, plus the mean and standard deviation of energy (RMS), spectral centroid, spectral bandwidth, spectral rolloff, zero-crossing rate, and fundamental frequency (pitch). A Random Forest with 300 trees and balanced class weights is then trained.

The data is split **by speaker**, meaning no speaker appears in both the training and test sets. This result therefore measures how well the model performs on **unseen people**.

| Metric | Value |
|---|---|
| Accuracy on the test set (528 files from unseen speakers) | about 64% |

`angry` and `neutral` are recognized fairly well, but `happy` and `surprise` are hard to detect because of the lack of samples.

### Approach B: CNN on Spectrograms

1. Each audio file is converted to a mel spectrogram (in decibels) and saved as an image without axes.
2. Images are resized to 128×128 with three color channels and normalized.
3. A small convolutional neural network is trained:

```
Input (128x128x3)
|- Conv2D(32, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.4)
|- Conv2D(20, 3x3, ReLU) -> MaxPooling(2x2) -> Dropout(0.4)
|- Flatten
|- Dense(32, ReLU) -> Dropout(0.4)
`- Dense(5, Softmax)
```

- Data split: 80% training and 20% test (stratified)
- Training uses `EarlyStopping` with a patience of 3 epochs

| Metric | Value |
|---|---|
| Accuracy on the test set | about 69.1% |

> ⚠️ **Important note:** in this approach the data was split randomly, not by speaker. Files from the same speaker may therefore appear in both training and test sets, so this accuracy is **not directly comparable** to the Random Forest accuracy. In addition, the same test set was also used for validation.

---

## 📁 Suggested Project Structure


```
Cinemood-emotion-detection/
├── face-photo
├──fer2013
│   ├── test
│   └── train
├── spectrograms
├── app.py
├── live_mood_intro.py
├── mood_model.keras
├── new_spectrogram.png
├── requirements.txt
├── sinmod.zip
├── voice_model.keras
├── پردازش تصویر.ipynb   
└── پردازش صدا.ipynb

 README.md
```

> Adapt this structure to the actual structure of your repository.

---

## ⚙️ Installation and Usage

### Prerequisites

- Python 3.10 or higher
- (Optional) a webcam for live detection

> If you run into a `soundfile` error when working with audio files, install it separately.

### Running the App

```bash
python app.py
```

Then open the address Flask shows in the terminal (usually `http://127.0.0.1:5000`) in your browser and use the interface to detect emotion from your face or voice.

---

## 🧪 Retraining the Models

Use the notebooks to train the models. First, download the datasets:

| Dataset | Link | Used for |
|---|---|---|
| FER-2013 | [Kaggle](https://www.kaggle.com/datasets/ananthu017/emotion-detection-fer) | Face model |
| ShEMO | [GitHub](https://github.com/mansourehk/ShEMO) | Voice model |

**Face model:** place the dataset zip file next to the notebook (the notebook assumes it is named `sinmod.zip`) so it is extracted into the `fer2013` folder. The expected folder layout is `fer2013/train/<emotion>/` and `fer2013/test/<emotion>/`. The training output is the file `mood_model.keras`.

**Voice model:** place the `.wav` files in `voices/female/` and `voices/male/`. The training output is the file `voice_model.keras`.

---

##  Vision and Future Work

- Merge the current user interfaces (which are early versions) into the final, unified Cinemood design
- Connect the emotion detection output to the movie and TV series recommendation system
- Improve accuracy on the under-represented speech classes (`happy` and `surprise`) with more data
- Evaluate the speech CNN with a speaker-based split for a fair comparison with the Random Forest

---

##  References

- **FER-2013:** [Emotion Detection FER on Kaggle](https://www.kaggle.com/datasets/ananthu017/emotion-detection-fer)
- **ShEMO:** [Persian speech emotion database](https://github.com/mansourehk/ShEMO)

</div>
