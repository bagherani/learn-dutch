export type Text = { en: string, fa: string }
export type Phrase = Text & { id: string, nl: string }
type Line = [nl: string, en: string, fa: string]
type Pair = [Line, Line, tip: Text]

function phrase(id: string, [nl, en, fa]: Line): Phrase {
  return { id, nl, en, fa }
}

function lesson(id: string, en: string, fa: string, pairs: Pair[]) {
  return {
    id, en, fa,
    phrases: pairs.flatMap(([a, b], i) => [
      phrase(`${id}-${2 * i + 1}`, a),
      phrase(`${id}-${2 * i + 2}`, b),
    ]),
    tips: pairs.map(([, , tip]) => tip),
  }
}

export const lessons = [
  lesson('hello', 'Greetings', 'سلام و احوالپرسی', [
    [
      ['Hallo!', 'Hello!', 'سلام!'],
      ['Goedemorgen!', 'Good morning!', 'صبح بخیر!'],
      { en: 'Try the g in goedemorgen like a soft Persian خ. The oe sounds like oo in “food”.', fa: 'صدای g در goedemorgen شبیه «خ» ملایم است. ترکیب oe را مثل «او» بگو.' },
    ], [
      ['Hoe gaat het?', 'How are you?', 'حالت چطوره؟'],
      ['Goed, dank je!', 'Fine, thank you!', 'خوبم، ممنون!'],
      { en: 'Hoe gaat het? literally means “How is it going?” Say the whole phrase in one breath.', fa: 'معنی کلمه‌به‌کلمهٔ Hoe gaat het? می‌شود «چطور پیش می‌ره؟». سعی کن آن را یک‌نفس بگویی.' },
    ], [
      ['Tot morgen!', 'See you tomorrow!', 'تا فردا!'],
      ['Doei!', 'Bye!', 'خداحافظ!'],
      { en: 'Tot means “until”. Swap morgen for straks to say “See you later today”.', fa: 'واژهٔ tot یعنی «تا». برای «تا بعد» در همان روز بگو Tot straks!' },
    ],
  ]),
  lesson('name', 'Introductions', 'معرفی خود', [
    [
      ['Hoe heet je?', 'What’s your name?', 'اسمت چیه؟'],
      ['Ik heet Sam.', 'My name is Sam.', 'اسمم سامه.'],
      { en: 'Replace Sam with your own name. Ik heet literally means “I am called”.', fa: 'به جای سام اسم خودت را بگو. عبارت Ik heet یعنی «اسم من ... است».' },
    ], [
      ['Waar kom je vandaan?', 'Where are you from?', 'اهل کجایی؟'],
      ['Ik kom uit Iran.', 'I’m from Iran.', 'اهل ایرانم.'],
      { en: 'Use uit for where you come from, not where you live now.', fa: 'برای گفتن اینکه اهل کجایی، قبل از نام کشور یا شهر از uit استفاده کن.' },
    ], [
      ['Waar woon je?', 'Where do you live?', 'کجا زندگی می‌کنی؟'],
      ['Ik woon in Utrecht.', 'I live in Utrecht.', 'در اوترخت زندگی می‌کنم.'],
      { en: 'After a question word like waar, the verb comes before je: Waar woon je?', fa: 'بعد از کلمهٔ پرسشی مثل waar، فعل قبل از ضمیر می‌آید: Waar woon je?' },
    ],
  ]),
  lesson('coffee', 'At the café', 'در کافه', [
    [
      ['Wat wilt u drinken?', 'What would you like to drink?', 'چی میل دارید بنوشید؟'],
      ['Een koffie, graag.', 'A coffee, please.', 'یک قهوه، لطفاً.'],
      { en: 'End an order with graag to sound polite. Try it with thee (tea).', fa: 'برای سفارش مؤدبانه در آخر جمله graag بگو. با thee (چای) هم امتحان کن.' },
    ], [
      ['Met melk of suiker?', 'With milk or sugar?', 'با شیر یا شکر؟'],
      ['Zonder suiker, alstublieft.', 'Without sugar, please.', 'بدون شکر، لطفاً.'],
      { en: 'Met means “with”; zonder means “without”. Alstublieft is the polite form of alsjeblieft.', fa: 'واژهٔ met یعنی «با» و zonder یعنی «بدون». شکل رسمی alsjeblieft می‌شود alstublieft.' },
    ], [
      ['Anders nog iets?', 'Anything else?', 'چیز دیگه‌ای هم میل دارید؟'],
      ['Nee, bedankt.', 'No, thanks.', 'نه، ممنون.'],
      { en: 'Listen for this short question at cafés, bakeries and markets.', fa: 'در کافه، نانوایی و بازار منتظر شنیدن این سؤال کوتاه باش.' },
    ],
  ]),
  lesson('basket', 'Shopping', 'خرید کردن', [
    [
      ['Kan ik u helpen?', 'Can I help you?', 'می‌تونم کمکتون کنم؟'],
      ['Ik zoek brood.', 'I’m looking for bread.', 'دنبال نان می‌گردم.'],
      { en: 'U is the polite “you”, like شما. Dutch zoeken needs no word for “for”.', fa: 'ضمیر u مثل «شما» رسمی است. بعد از zoek مستقیم اسم چیزی را که می‌خواهی بگو.' },
    ], [
      ['Hoeveel wilt u?', 'How much would you like?', 'چقدر می‌خواهید؟'],
      ['Twee broden, graag.', 'Two loaves, please.', 'دو تا نان، لطفاً.'],
      { en: 'One loaf is één brood. In twee broden, the long o sound stays the same.', fa: 'یک نان می‌شود één brood و دو نان twee broden. صدای «اُ» در هر دو کشیده است.' },
    ], [
      ['Dat is vijf euro.', 'That’s five euros.', 'می‌شه پنج یورو.'],
      ['Mag ik pinnen?', 'Can I pay by card?', 'می‌تونم با کارت پرداخت کنم؟'],
      { en: 'Use pinnen for paying by card. Contant means in cash.', fa: 'برای پرداخت با کارت از pinnen استفاده کن. پرداخت نقدی می‌شود contant.' },
    ],
  ]),
  lesson('clock', 'Telling time', 'گفتن ساعت', [
    [
      ['Hoe laat is het?', 'What time is it?', 'ساعت چنده؟'],
      ['Het is drie uur.', 'It’s three o’clock.', 'ساعت سه است.'],
      { en: 'Count the hours: één, twee, drie, vier, vijf. Uur stays singular after a number.', fa: 'ساعت‌ها را بشمار: één، twee، drie، vier، vijf. واژهٔ uur بعد از عدد مفرد می‌ماند.' },
    ], [
      ['Hoe laat begint de les?', 'What time does class start?', 'کلاس ساعت چند شروع می‌شه؟'],
      ['Om half vier.', 'At half past three.', 'ساعت سه و نیم.'],
      { en: 'Half vier is 3:30, halfway to four. Dutch counts toward the next hour!', fa: 'حواست باشد! half vier یعنی نصف راه تا ساعت چهار، یعنی سه و نیم.' },
    ], [
      ['Wanneer is de pauze?', 'When is the break?', 'زنگ تفریح کیه؟'],
      ['Om kwart over vier.', 'At a quarter past four.', 'ساعت چهار و ربع.'],
      { en: 'Kwart over is a quarter past. Kwart voor vier is 3:45.', fa: 'عبارت kwart over یعنی «و ربع». برای یک ربع به چهار بگو kwart voor vier.' },
    ],
  ]),
  lesson('map', 'Finding your way', 'پرسیدن آدرس', [
    [
      ['Waar is het station?', 'Where is the station?', 'ایستگاه کجاست؟'],
      ['Loop rechtdoor.', 'Walk straight ahead.', 'مستقیم پیاده برو.'],
      { en: 'Use Waar is …? with a place. Learn the article with it: het station.', fa: 'بعد از Waar is نام مکان را با حرف تعریفش بگو، مثلاً het station.' },
    ], [
      ['En dan?', 'And then?', 'بعدش چی؟'],
      ['Ga links bij de brug.', 'Turn left at the bridge.', 'کنار پل به چپ بپیچ.'],
      { en: 'Point left and say links. Point right and say rechts.', fa: 'به چپ اشاره کن و بگو links. به راست اشاره کن و بگو rechts.' },
    ], [
      ['Is het ver?', 'Is it far?', 'دوره؟'],
      ['Nee, het is dichtbij.', 'No, it’s close.', 'نه، نزدیکه.'],
      { en: 'To make a yes/no question, move the verb to the front: Het is ver → Is het ver?', fa: 'برای سؤال بله یا نه، فعل را اول بیاور. به جای Het is ver بگو Is het ver?' },
    ],
  ]),
  lesson('train', 'Taking the train', 'سفر با قطار', [
    [
      ['Waar gaat u naartoe?', 'Where are you going?', 'کجا می‌رید؟'],
      ['Naar Amsterdam.', 'To Amsterdam.', 'به آمستردام.'],
      { en: 'Naar points to your destination. Compare uit Iran (from Iran).', fa: 'برای مقصد از naar استفاده کن. برای مبدأ از uit، مثل uit Iran.' },
    ], [
      ['Enkele reis of retour?', 'One way or return?', 'یک‌طرفه یا رفت‌وبرگشت؟'],
      ['Een retour, graag.', 'A return ticket, please.', 'یک بلیت رفت‌وبرگشت، لطفاً.'],
      { en: 'Reis means journey. The ei sounds like the ij in vijf.', fa: 'واژهٔ reis یعنی سفر. صدای ei مثل ij در vijf است.' },
    ], [
      ['Van welk spoor vertrekt de trein?', 'Which track does the train leave from?', 'قطار از کدوم خط حرکت می‌کنه؟'],
      ['Van spoor zes.', 'From track six.', 'از خط شش.'],
      { en: 'Look for spoor on the board. Count on: zes, zeven, acht, negen, tien.', fa: 'روی تابلو دنبال spoor بگرد. از شش تا ده بشمار: zes، zeven، acht، negen، tien.' },
    ],
  ]),
  lesson('home', 'At home', 'در خانه', [
    [
      ['Kom binnen!', 'Come in!', 'بیا تو!'],
      ['Wat een mooi huis!', 'What a lovely house!', 'چه خونهٔ قشنگی!'],
      { en: 'Wat een …! expresses surprise. Try Wat een mooie tuin! for a lovely garden.', fa: 'برای نشان دادن تعجب از Wat een استفاده کن. برای «چه باغچهٔ زیبایی!» بگو Wat een mooie tuin!' },
    ], [
      ['Wil je iets drinken?', 'Would you like something to drink?', 'چیزی می‌نوشی؟'],
      ['Ja, graag wat water.', 'Yes, some water please.', 'بله، کمی آب لطفاً.'],
      { en: 'Here wat means “some”, not “what”. Iets means “something”.', fa: 'اینجا wat یعنی «کمی» نه «چه». واژهٔ iets یعنی «چیزی».' },
    ], [
      ['Waar is de keuken?', 'Where’s the kitchen?', 'آشپزخونه کجاست؟'],
      ['Naast de woonkamer.', 'Next to the living room.', 'کنار اتاق نشیمن.'],
      { en: 'Name the rooms as you walk through your home: de keuken, de woonkamer.', fa: 'موقع راه رفتن در خانه اتاق‌ها را نام ببر: de keuken و de woonkamer.' },
    ],
  ]),
  lesson('family', 'Family', 'خانواده', [
    [
      ['Wie is dat?', 'Who’s that?', 'اون کیه؟'],
      ['Dat is mijn zus.', 'That’s my sister.', 'اون خواهرمه.'],
      { en: 'Mijn comes before the person or thing you mean: mijn zus, mijn huis.', fa: 'برخلاف فارسی، کلمهٔ ملکی را قبل از اسم بگو: mijn zus یعنی «خواهر من».' },
    ], [
      ['Heb je ook een broer?', 'Do you also have a brother?', 'برادر هم داری؟'],
      ['Ja, ik heb twee broers.', 'Yes, I have two brothers.', 'بله، دو برادر دارم.'],
      { en: 'Compare ik heb (I have) with heb je? (do you have?).', fa: 'برای «دارم» بگو ik heb و برای پرسیدن «داری؟» بگو heb je?' },
    ], [
      ['Waar wonen je ouders?', 'Where do your parents live?', 'پدر و مادرت کجا زندگی می‌کنن؟'],
      ['Mijn ouders wonen in Leiden.', 'My parents live in Leiden.', 'پدر و مادرم در لیدن زندگی می‌کنن.'],
      { en: 'With more than one person use wonen: ik woon, ze wonen.', fa: 'برای چند نفر از wonen استفاده کن: ik woon برای من و ze wonen برای آن‌ها.' },
    ],
  ]),
  lesson('sun', 'The weather', 'آب و هوا', [
    [
      ['Hoe is het weer?', 'What’s the weather like?', 'هوا چطوره؟'],
      ['De zon schijnt.', 'The sun is shining.', 'آفتاب می‌تابه.'],
      { en: 'Het weer is the weather. Weer without het can also mean “again”.', fa: 'عبارت het weer یعنی «آب و هوا». واژهٔ weer به‌تنهایی می‌تواند معنی «دوباره» هم بدهد.' },
    ], [
      ['Is het warm buiten?', 'Is it warm outside?', 'بیرون گرمه؟'],
      ['Nee, het is koud.', 'No, it’s cold.', 'نه، سرده.'],
      { en: 'Dutch needs a subject for weather: say het is koud, not just is koud.', fa: 'در هلندی حتی برای هوا هم فاعل لازم است. برای «سرده» بگو het is koud.' },
    ], [
      ['Gaat het regenen?', 'Is it going to rain?', 'قراره بارون بیاد؟'],
      ['Ja, over een uur.', 'Yes, in an hour.', 'بله، یک ساعت دیگه.'],
      { en: 'Use over for time from now. Over tien minuten means “in ten minutes”.', fa: 'برای گفتن اینکه چقدر تا یک اتفاق مانده از over استفاده کن. مثلاً over tien minuten یعنی «ده دقیقهٔ دیگر».' },
    ],
  ]),
  lesson('health', 'At the doctor’s', 'مطب پزشک', [
    [
      ['Wat is er aan de hand?', 'What’s wrong?', 'چی شده؟'],
      ['Ik voel me niet goed.', 'I don’t feel well.', 'حالم خوب نیست.'],
      { en: 'Use niet to make goed negative. Compare Ik voel me goed.', fa: 'برای منفی کردن goed از niet استفاده کن. جملهٔ مثبت می‌شود Ik voel me goed.' },
    ], [
      ['Waar heeft u pijn?', 'Where does it hurt?', 'کجاتون درد می‌کنه؟'],
      ['Ik heb hoofdpijn.', 'I have a headache.', 'سردرد دارم.'],
      { en: 'Combine hoofd (head) with pijn (pain). Buikpijn is a stomachache.', fa: 'ترکیب hoofd (سر) و pijn (درد) می‌شود سردرد. به همین شکل buikpijn یعنی دل‌درد.' },
    ], [
      ['Sinds wanneer?', 'Since when?', 'از کی؟'],
      ['Sinds gisteren.', 'Since yesterday.', 'از دیروز.'],
      { en: 'Try three days in a row: gisteren (yesterday), vandaag (today), morgen (tomorrow).', fa: 'سه روز پشت سر هم را بگو: gisteren (دیروز)، vandaag (امروز)، morgen (فردا).' },
    ],
  ]),
  lesson('calendar', 'Making plans', 'قرار گذاشتن', [
    [
      ['Heb je zaterdag tijd?', 'Do you have time on Saturday?', 'شنبه وقت داری؟'],
      ['Ja, in de middag.', 'Yes, in the afternoon.', 'بله، بعدازظهر.'],
      { en: 'Days start with a lowercase letter in Dutch: vrijdag, zaterdag, zondag.', fa: 'در هلندی روزها با حرف کوچک شروع می‌شوند: vrijdag (جمعه)، zaterdag (شنبه)، zondag (یکشنبه).' },
    ], [
      ['Zullen we gaan fietsen?', 'Shall we go cycling?', 'بریم دوچرخه‌سواری؟'],
      ['Leuk idee!', 'Nice idea!', 'فکر خوبیه!'],
      { en: 'Suggest something with Zullen we …? Try wandelen (to walk) instead of fietsen.', fa: 'برای پیشنهاد دادن با Zullen we شروع کن. به جای fietsen از wandelen (قدم زدن) استفاده کن.' },
    ], [
      ['Waar spreken we af?', 'Where shall we meet?', 'کجا قرار بذاریم؟'],
      ['Om twee uur bij het park.', 'At two by the park.', 'ساعت دو کنار پارک.'],
      { en: 'Give the time first, then the place. Try setting a different time and place aloud.', fa: 'اول زمان و بعد مکان را بگو. حالا با صدای بلند یک ساعت و مکان دیگر پیشنهاد بده.' },
    ],
  ]),
]

function word(art: string, noun: Line, example: Line) {
  return { art, noun: phrase(`word-${art}`, noun), example: phrase(`example-${art}`, example) }
}

export const words = [
  word('home', ['het huis', 'house', 'خانه'], ['Dit is mijn huis.', 'This is my house.', 'این خانهٔ من است.']),
  word('coffee', ['de koffie', 'coffee', 'قهوه'], ['Ik drink koffie.', 'I drink coffee.', 'قهوه می‌نوشم.']),
  word('train', ['de trein', 'train', 'قطار'], ['De trein is hier.', 'The train is here.', 'قطار اینجاست.']),
  word('clock', ['de klok', 'clock', 'ساعت'], ['De klok hangt aan de muur.', 'The clock is on the wall.', 'ساعت روی دیوار است.']),
  word('bike', ['de fiets', 'bicycle', 'دوچرخه'], ['Ik ga met de fiets.', 'I go by bike.', 'با دوچرخه می‌روم.']),
  word('sun', ['de zon', 'sun', 'خورشید'], ['Ik zit in de zon.', 'I’m sitting in the sun.', 'زیر آفتاب نشسته‌ام.']),
  word('basket', ['de mand', 'basket', 'سبد'], ['De mand is vol.', 'The basket is full.', 'سبد پر است.']),
]

export const phrases = [
  ...lessons.flatMap(l => l.phrases),
  ...words.flatMap(w => [w.noun, w.example]),
]
