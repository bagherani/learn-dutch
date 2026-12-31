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

export const units: Text[] = [
  { en: 'First conversations', fa: 'اولین گفت‌وگوها' },
  { en: 'Everyday life', fa: 'زندگی روزمره' },
  { en: 'A day in Dutch', fa: 'یک روز به هلندی' },
  { en: 'Getting settled', fa: 'شروع زندگی در هلند' },
  { en: 'Making connections', fa: 'ارتباط با دیگران' },
  { en: 'Telling stories', fa: 'تعریف کردن ماجراها' },
  { en: 'Solving problems', fa: 'حل مشکلات' },
  { en: 'Work and study', fa: 'کار و تحصیل' },
  { en: 'Out in the world', fa: 'زندگی اجتماعی' },
  { en: 'Opinions and memories', fa: 'نظرها و خاطره‌ها' },
]

export const lessons = [
  lesson('hello', 'Greetings', 'سلام و احوالپرسی', [
    [
      ['Hallo!', 'Hello!', 'سلام!'],
      ['Goedemorgen!', 'Good morning!', 'صبح بخیر!'],
      { en: 'Try the first g in goedemorgen like a gentle Persian خ. The oe is like the vowel in “food”, but shorter.', fa: 'برای g اول در goedemorgen صدایی شبیه «خ» ملایم بساز. ترکیب oe را شبیه «او» اما کوتاه‌تر بگو.' },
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
      { en: 'In a direct question with waar, the verb comes before je: Waar woon je?', fa: 'در سؤال مستقیم با waar فعل قبل از je می‌آید: Waar woon je?' },
    ],
  ]),
  lesson('coffee', 'At the café', 'در کافه', [
    [
      ['Wat wilt u drinken?', 'What would you like to drink?', 'برای نوشیدن چی میل دارید؟'],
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
      ['Ga linksaf bij de brug.', 'Turn left at the bridge.', 'کنار پل به چپ بپیچ.'],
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
      { en: 'Naar points to your destination. Compare uit Iran (from Iran).', fa: 'برای مقصد از naar استفاده کن. برای بیان اینکه اهل کجایی از uit استفاده کن، مثل uit Iran.' },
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
  lesson('bed', 'Waking up', 'بیدار شدن', [
    [
      ['Ben je wakker?', 'Are you awake?', 'بیداری؟'],
      ['Ja, ik sta nu op.', 'Yes, I’m getting up now.', 'آره، الان بلند می‌شم.'],
      { en: 'Opstaan splits in two. Say ik sta, add when, then finish with op.', fa: 'فعل opstaan دو قسمت می‌شود. اول ik sta، بعد زمان و در آخر op را بگو.' },
    ], [
      ['Wanneer sta je op?', 'When do you get up?', 'کی بلند می‌شی؟'],
      ['Meestal om zeven uur.', 'Usually at seven.', 'معمولاً ساعت هفت.'],
      { en: 'Meestal means usually. Try swapping it for altijd (always) or soms (sometimes).', fa: 'واژهٔ meestal یعنی «معمولاً». به جایش altijd (همیشه) یا soms (گاهی) بگذار.' },
    ], [
      ['En in het weekend?', 'And at the weekend?', 'آخر هفته چطور؟'],
      ['Dan slaap ik langer.', 'Then I sleep longer.', 'اون وقت بیشتر می‌خوابم.'],
      { en: 'Dan takes the first position, so the verb comes next: Dan slaap ik, not Dan ik slaap.', fa: 'وقتی dan اول می‌آید، جای دوم برای فعل است. پس بگو Dan slaap ik نه Dan ik slaap.' },
    ],
  ]),
  lesson('bread', 'Breakfast', 'صبحانه', [
    [
      ['Heb je honger?', 'Are you hungry?', 'گرسنه‌ای؟'],
      ['Ja, ik heb trek.', 'Yes, I feel like eating.', 'آره، دلم می‌خواد چیزی بخورم.'],
      { en: 'In Dutch you have hunger: ik heb honger. Thirst works the same way: ik heb dorst.', fa: 'در هلندی برای گرسنگی از «داشتن» استفاده می‌کنی: ik heb honger. تشنه‌ام هم می‌شود ik heb dorst.' },
    ], [
      ['Wat eet je als ontbijt?', 'What do you eat for breakfast?', 'برای صبحانه چی می‌خوری؟'],
      ['Brood met kaas.', 'Bread with cheese.', 'نان و پنیر.'],
      { en: 'Describe a topping with met. Try brood met jam or brood met ei.', fa: 'برای چیزی که روی نان می‌گذاری از met استفاده کن، مثل brood met jam (نان و مربا).' },
    ], [
      ['Wil je nog een ei?', 'Would you like another egg?', 'یه تخم‌مرغ دیگه می‌خوای؟'],
      ['Nee, ik zit vol.', 'No, I’m full.', 'نه، سیرم.'],
      { en: 'Nog een means one more. Ask for another coffee: Nog een koffie, graag.', fa: 'عبارت nog een یعنی «یکی دیگر». برای یک قهوهٔ دیگر بگو Nog een koffie, graag.' },
    ],
  ]),
  lesson('shoes', 'Getting dressed', 'لباس پوشیدن', [
    [
      ['Wat trek je aan?', 'What are you putting on?', 'چی می‌پوشی؟'],
      ['Ik trek mijn blauwe trui aan.', 'I’m putting on my blue sweater.', 'پلیور آبیم رو می‌پوشم.'],
      { en: 'The clothing goes between trek and aan. Replace mijn blauwe trui with mijn jas.', fa: 'نام لباس بین trek و aan می‌آید. به جای mijn blauwe trui بگو mijn jas.' },
    ], [
      ['Waar zijn mijn schoenen?', 'Where are my shoes?', 'کفش‌هام کجان؟'],
      ['Ze staan onder de stoel.', 'They’re under the chair.', 'زیر صندلی هستن.'],
      { en: 'Use staan for things standing on a base, including shoes resting on their soles.', fa: 'برای چیزهایی که روی پایه یا کف خود قرار دارند از staan استفاده کن، حتی برای کفش‌ها.' },
    ], [
      ['Zijn dit jouw schoenen?', 'Are these your shoes?', 'این‌ها کفش‌های تو هستن؟'],
      ['Nee, die zijn van jou.', 'No, those are yours.', 'نه، اون‌ها مال تو هستن.'],
      { en: 'Jouw comes before a noun: jouw schoenen. Use van jou on its own for yours.', fa: 'قبل از اسم از jouw استفاده کن: jouw schoenen. برای «مال تو» به‌تنهایی بگو van jou.' },
    ],
  ]),
  lesson('bus', 'On the bus', 'در اتوبوس', [
    [
      ['Gaat deze bus naar het centrum?', 'Does this bus go to the city centre?', 'این اتوبوس به مرکز شهر می‌ره؟'],
      ['Ja, stap maar in.', 'Yes, hop on.', 'بله، بفرمایید سوار بشید.'],
      { en: 'Deze goes with de words: de bus → deze bus. With het words: het huis → dit huis.', fa: 'برای اسم‌های de از deze استفاده کن، مثل deze bus. برای اسم‌های het بگو dit، مثل dit huis.' },
    ], [
      ['Waar moet ik uitstappen?', 'Where should I get off?', 'کجا باید پیاده بشم؟'],
      ['Bij de volgende halte.', 'At the next stop.', 'ایستگاه بعدی.'],
      { en: 'After moet, send the complete verb to the end: Ik moet hier uitstappen.', fa: 'بعد از moet شکل کامل فعل در انتهای جمله می‌آید: Ik moet hier uitstappen.' },
    ], [
      ['Moet ik mijn kaart gebruiken?', 'Do I need to use my card?', 'باید از کارتم استفاده کنم؟'],
      ['Ja, houd je kaart hier.', 'Yes, hold your card here.', 'بله، کارتت رو اینجا بگیر.'],
      { en: 'On public transport, inchecken is tapping in and uitchecken is tapping out.', fa: 'در حمل‌ونقل عمومی inchecken یعنی ثبت ورود با کارت و uitchecken یعنی ثبت خروج.' },
    ],
  ]),
  lesson('book', 'In Dutch class', 'در کلاس هلندی', [
    [
      ['Begrijp je de vraag?', 'Do you understand the question?', 'سؤال رو متوجه می‌شی؟'],
      ['Ik begrijp het niet.', 'I don’t understand.', 'متوجه نمی‌شم.'],
      { en: 'Learn this rescue phrase as a whole. Het stands for what you didn’t understand.', fa: 'این عبارت کاربردی را یک‌جا یاد بگیر. واژهٔ het به چیزی اشاره دارد که نفهمیدی.' },
    ], [
      ['Kunt u dat herhalen?', 'Could you repeat that?', 'می‌شه تکرار کنید؟'],
      ['Natuurlijk, geen probleem.', 'Of course, no problem.', 'البته، مشکلی نیست.'],
      { en: 'Kunt u …? is polite. With a classmate, ask Kun je dat herhalen?', fa: 'عبارت Kunt u رسمی است. از هم‌کلاسی‌ات بپرس Kun je dat herhalen?' },
    ], [
      ['Kunt u wat langzamer praten?', 'Could you speak a little more slowly?', 'می‌شه کمی آهسته‌تر صحبت کنید؟'],
      ['Ja, ik zal langzamer praten.', 'Yes, I’ll speak more slowly.', 'بله، آهسته‌تر صحبت می‌کنم.'],
      { en: 'Add -er for a comparison: langzaam → langzamer. Wat softens the request.', fa: 'برای مقایسه er اضافه کن: langzaam یعنی آهسته و langzamer یعنی آهسته‌تر. کلمهٔ wat درخواست را ملایم‌تر می‌کند.' },
    ],
  ]),
  lesson('tea', 'Taking a break', 'وقت استراحت', [
    [
      ['Heb je even tijd?', 'Do you have a moment?', 'یه لحظه وقت داری؟'],
      ['Ja, ik heb nu pauze.', 'Yes, I’m on a break now.', 'آره، الان وقت استراحتمه.'],
      { en: 'Even often means “for a moment”. It makes a request feel small.', fa: 'واژهٔ even اغلب یعنی «یک لحظه» و درخواست را خودمانی‌تر می‌کند.' },
    ], [
      ['Wat drink je liever?', 'What would you rather drink?', 'ترجیح می‌دی چی بنوشی؟'],
      ['Ik drink liever thee dan koffie.', 'I prefer tea to coffee.', 'چای رو به قهوه ترجیح می‌دم.'],
      { en: 'Put your favourite first: liever A dan B. Swap the drinks to change the preference.', fa: 'چیزی را که بیشتر دوست داری اول بگو: liever A dan B. جای دو نوشیدنی را عوض کن.' },
    ], [
      ['Hoe lang duurt de pauze?', 'How long is the break?', 'استراحت چقدر طول می‌کشه؟'],
      ['Nog tien minuten.', 'Ten more minutes.', 'ده دقیقهٔ دیگه.'],
      { en: 'Hoe laat asks for a clock time. Hoe lang asks for a duration.', fa: 'برای پرسیدن ساعت از Hoe laat و برای مدت زمان از Hoe lang استفاده کن.' },
    ],
  ]),
  lesson('key', 'Renting a room', 'اجارهٔ اتاق', [
    [
      ['Is de kamer nog vrij?', 'Is the room still available?', 'اتاق هنوز خالیه؟'],
      ['Ja, vanaf volgende week.', 'Yes, from next week.', 'بله، از هفتهٔ آینده.'],
      { en: 'Vrij here means available, not free of charge. Gratis means you pay nothing.', fa: 'اینجا vrij یعنی «خالی» نه «رایگان». برای رایگان بگو gratis.' },
    ], [
      ['Hoe hoog is de huur?', 'How much is the rent?', 'اجاره چقدره؟'],
      ['Zeshonderd euro per maand.', 'Six hundred euros per month.', 'ماهی ششصد یورو.'],
      { en: 'Build hundreds as one word: zes + honderd = zeshonderd.', fa: 'صدگان را یک‌کلمه‌ای بنویس. ترکیب zes و honderd می‌شود zeshonderd.' },
    ], [
      ['Mag ik de kamer zien?', 'May I see the room?', 'می‌تونم اتاق رو ببینم؟'],
      ['Dat kan morgen.', 'That’s possible tomorrow.', 'فردا امکانش هست.'],
      { en: 'Mag ik …? asks for permission. Keep zien at the end.', fa: 'برای اجازه گرفتن از Mag ik استفاده کن. فعل zien در آخر می‌آید.' },
    ],
  ]),
  lesson('letter', 'At the town hall', 'در شهرداری', [
    [
      ['Heeft u een afspraak?', 'Do you have an appointment?', 'وقت قبلی دارید؟'],
      ['Ja, om negen uur.', 'Yes, at nine.', 'بله، ساعت نه.'],
      { en: 'An appointment is de afspraak. To make one, say een afspraak maken.', fa: 'وقت ملاقات می‌شود de afspraak. برای «وقت گرفتن» بگو een afspraak maken.' },
    ], [
      ['Wat is uw adres?', 'What is your address?', 'آدرس شما چیه؟'],
      ['Ik woon op nummer twaalf.', 'I live at number twelve.', 'من پلاک دوازده زندگی می‌کنم.'],
      { en: 'Uw is the polite possessive: uw adres. Compare u woont (you live).', fa: 'ضمیر ملکی رسمی uw است، مثل uw adres. برای خود «شما» از u استفاده کن: u woont.' },
    ], [
      ['Mag ik uw paspoort zien?', 'May I see your passport?', 'می‌تونم گذرنامه‌تون رو ببینم؟'],
      ['Alstublieft, hier is mijn paspoort.', 'Here you are, here’s my passport.', 'بفرمایید، این هم گذرنامه‌ام.'],
      { en: 'Alstublieft can mean both please and here you are. Watch who is handing something over.', fa: 'موقع درخواست، alstublieft یعنی «لطفاً» و موقع تحویل دادن چیزی یعنی «بفرمایید».' },
    ],
  ]),
  lesson('phone', 'On the phone', 'پشت تلفن', [
    [
      ['Goedemiddag, met Sarah.', 'Good afternoon, Sarah speaking.', 'بعدازظهر بخیر، سارا هستم.'],
      ['Hallo, met Peter.', 'Hello, this is Peter.', 'سلام، پیتر هستم.'],
      { en: 'On the phone, introduce yourself with met and your name. Try it aloud.', fa: 'پشت تلفن برای معرفی خودت met و بعد اسمت را بگو. حالا با صدای بلند امتحان کن.' },
    ], [
      ['Kan ik Noor spreken?', 'Can I speak to Noor?', 'می‌تونم با نور صحبت کنم؟'],
      ['Ze is er nu niet.', 'She isn’t here right now.', 'الان اینجا نیست.'],
      { en: 'Here er refers to being present. Ze is er means “She’s here”; Ze is er niet means “She’s not here”.', fa: 'در این جمله er به حضور در محل اشاره دارد. عبارت Ze is er یعنی «او اینجاست».' },
    ], [
      ['Zal ik later terugbellen?', 'Shall I call back later?', 'بعداً دوباره زنگ بزنم؟'],
      ['Ja, bel na vijf uur terug.', 'Yes, call back after five.', 'بله، بعد از ساعت پنج دوباره زنگ بزن.'],
      { en: 'Hear how terugbellen splits in a direct instruction: bel … terug.', fa: 'در جملهٔ دستوری فعل terugbellen جدا می‌شود. به دو بخش bel و terug گوش کن.' },
    ],
  ]),
  lesson('card', 'Paying the bill', 'پرداخت صورت‌حساب', [
    [
      ['Mogen we de rekening?', 'May we have the bill?', 'می‌شه صورت‌حساب رو بیارید؟'],
      ['Wilt u samen betalen?', 'Would you like to pay together?', 'می‌خواهید با هم حساب کنید؟'],
      { en: 'One person asks Mag ik …? Two or more ask Mogen we …?', fa: 'برای خودت بگو Mag ik و برای درخواست از طرف چند نفر بگو Mogen we.' },
    ], [
      ['Kunnen we apart betalen?', 'Can we pay separately?', 'می‌تونیم جدا حساب کنیم؟'],
      ['Dat is twaalf euro per persoon.', 'That’s twelve euros per person.', 'نفری دوازده یورو می‌شه.'],
      { en: 'Samen and apart are opposites. Per persoon means for each person.', fa: 'واژهٔ samen یعنی با هم و apart یعنی جدا. عبارت per persoon یعنی برای هر نفر.' },
    ], [
      ['Wilt u de bon?', 'Would you like the receipt?', 'رسید می‌خواهید؟'],
      ['Ja, mag ik een bonnetje?', 'Yes, could I have a receipt?', 'بله، می‌شه یه رسید بدید؟'],
      { en: 'A small bon is a bonnetje. Dutch diminutives always take het: het bonnetje.', fa: 'شکل کوچک‌شدهٔ bon می‌شود bonnetje. همهٔ اسم‌های کوچک‌شده در حالت مفرد het می‌گیرند.' },
    ],
  ]),
  lesson('computer', 'At work', 'در محل کار', [
    [
      ['Waar werk je?', 'Where do you work?', 'کجا کار می‌کنی؟'],
      ['Ik werk op kantoor.', 'I work in an office.', 'در اداره کار می‌کنم.'],
      { en: 'Learn the combination op kantoor, without an article. At home is thuis.', fa: 'عبارت op kantoor را یک‌جا و بدون حرف تعریف یاد بگیر. برای «در خانه» بگو thuis.' },
    ], [
      ['Hoeveel dagen werk je?', 'How many days do you work?', 'چند روز کار می‌کنی؟'],
      ['Vier dagen per week.', 'Four days a week.', 'هفته‌ای چهار روز.'],
      { en: 'One day is een dag. In dagen, the vowel becomes long. Compare dag and dagen.', fa: 'واکهٔ a در dag کوتاه و در جمع آن یعنی dagen کشیده است. هر دو را بلند بگو.' },
    ], [
      ['Werk je morgen thuis?', 'Are you working from home tomorrow?', 'فردا از خونه کار می‌کنی؟'],
      ['Nee, morgen ben ik vrij.', 'No, I’m off tomorrow.', 'نه، فردا تعطیلم.'],
      { en: 'A present-tense verb plus morgen can express the future. No extra verb is needed.', fa: 'با فعل زمان حال و کلمهٔ morgen می‌توانی دربارهٔ آینده حرف بزنی. فعل دیگری لازم نیست.' },
    ],
  ]),
  lesson('store', 'Exchanges and returns', 'تعویض و پس دادن کالا', [
    [
      ['Ik wil dit graag ruilen.', 'I’d like to exchange this.', 'می‌خوام این رو عوض کنم.'],
      ['Wat is er mis mee?', 'What’s wrong with it?', 'چه مشکلی داره؟'],
      { en: 'Ruilen is exchanging something. Terugbrengen means bringing it back.', fa: 'فعل ruilen یعنی عوض کردن و terugbrengen یعنی پس آوردن.' },
    ], [
      ['Deze jas is te klein.', 'This coat is too small.', 'این کت زیادی کوچیکه.'],
      ['Welke maat heeft u nodig?', 'What size do you need?', 'چه سایزی لازم دارید؟'],
      { en: 'Put te before an adjective for too: te klein, te groot, te duur.', fa: 'قبل از صفت te بگذار تا معنی «بیش از حد» بدهد: te klein، te groot یا te duur.' },
    ], [
      ['Een maat groter, graag.', 'One size bigger, please.', 'یک سایز بزرگ‌تر، لطفاً.'],
      ['U kunt hem daar passen.', 'You can try it on over there.', 'می‌تونید اونجا امتحانش کنید.'],
      { en: 'Here hem refers to de jas. Use het for a het word like het shirt.', fa: 'اینجا hem به de jas اشاره دارد. برای اسم‌هایی مثل het shirt از het استفاده کن.' },
    ],
  ]),
  lesson('park', 'Inviting a friend', 'دعوت از دوست', [
    [
      ['Ga je mee naar het park?', 'Are you coming to the park with us?', 'با ما میای پارک؟'],
      ['Ja, gezellig!', 'Yes, that sounds fun!', 'آره، چه خوب!'],
      { en: 'Mee means along. Gezellig describes the pleasant feeling of being together.', fa: 'واژهٔ mee یعنی همراه. کلمهٔ gezellig حس خوب دور هم بودن را توصیف می‌کند.' },
    ], [
      ['Wie komt er nog meer?', 'Who else is coming?', 'دیگه کی میاد؟'],
      ['Mijn buurvrouw komt ook.', 'My neighbour is coming too.', 'خانم همسایه‌ام هم میاد.'],
      { en: 'De buurvrouw is a female neighbour, de buurman a male neighbour. Together: de buren.', fa: 'همسایهٔ زن می‌شود de buurvrouw و همسایهٔ مرد de buurman. جمعشان می‌شود de buren.' },
    ], [
      ['Zal ik iets meenemen?', 'Shall I bring something?', 'چیزی بیارم؟'],
      ['Neem wat fruit mee.', 'Bring some fruit.', 'کمی میوه بیار.'],
      { en: 'Meenemen splits into neem … mee. Try another item, like wat water.', fa: 'فعل meenemen جدا می‌شود: neem و mee. با wat water (کمی آب) تمرین کن.' },
    ],
  ]),
  lesson('dog', 'Meeting a neighbour', 'آشنایی با همسایه', [
    [
      ['Bent u hier nieuw?', 'Are you new here?', 'شما تازه به اینجا اومدید؟'],
      ['Ja, ik woon hier sinds maandag.', 'Yes, I’ve lived here since Monday.', 'بله، از دوشنبه اینجا زندگی می‌کنم.'],
      { en: 'Use the present tense with sinds when something continues now: ik woon hier sinds …', fa: 'برای کاری که هنوز ادامه دارد با sinds از زمان حال استفاده کن، مثل ik woon hier sinds maandag.' },
    ], [
      ['Is dat uw hond?', 'Is that your dog?', 'اون سگ شماست؟'],
      ['Ja, hij heet Max.', 'Yes, his name is Max.', 'آره، اسمش مکسه.'],
      { en: 'Compare my and your: mijn hond, jouw hond, uw hond. The last is polite.', fa: 'مقایسه کن: mijn hond سگ من، jouw hond سگ تو و uw hond سگ شما.' },
    ], [
      ['Mag ik hem aaien?', 'May I pet him?', 'اجازه هست نوازشش کنم؟'],
      ['Ja, hij is heel lief.', 'Yes, he’s very sweet.', 'آره، خیلی مهربونه.'],
      { en: 'Hij is the subject; hem is the object. Hij ziet mij means he sees me. Ik zie hem means I see him.', fa: 'برای فاعل از hij و برای مفعول از hem استفاده کن. بگو Hij ziet mij یعنی او مرا می‌بیند و Ik zie hem یعنی من او را می‌بینم.' },
    ],
  ]),
  lesson('cake', 'A birthday', 'جشن تولد', [
    [
      ['Gefeliciteerd met je verjaardag!', 'Happy birthday!', 'تولدت مبارک!'],
      ['Dank je wel voor de bloemen.', 'Thank you for the flowers.', 'ممنون بابت گل‌ها.'],
      { en: 'Congratulate someone with gefeliciteerd met … but thank them with bedankt voor …', fa: 'برای تبریک از met بعد از gefeliciteerd استفاده کن. برای تشکر بعد از bedankt از voor استفاده کن.' },
    ], [
      ['Hoe oud ben je nu?', 'How old are you now?', 'الان چند سالته؟'],
      ['Ik ben dertig geworden.', 'I turned thirty.', 'سی ساله شدم.'],
      { en: 'For age, use zijn: Ik ben dertig. Worden describes the change to that age.', fa: 'برای گفتن سن از zijn استفاده کن: Ik ben dertig. فعل worden تغییر و رسیدن به آن سن را نشان می‌دهد.' },
    ], [
      ['Wil je een stukje taart?', 'Would you like a slice of cake?', 'یه تکه کیک می‌خوای؟'],
      ['Een klein stukje, graag.', 'A small piece, please.', 'یه تکهٔ کوچیک، لطفاً.'],
      { en: 'Stukje is a little piece. Try een stukje kaas or een stukje brood.', fa: 'واژهٔ stukje یعنی تکهٔ کوچک. با پنیر یا نان تمرین کن: een stukje kaas یا een stukje brood.' },
    ],
  ]),
  lesson('gift', 'Choosing a gift', 'انتخاب هدیه', [
    [
      ['Voor wie is het cadeau?', 'Who’s the present for?', 'هدیه برای کیه؟'],
      ['Voor mijn beste vriend.', 'For my best friend.', 'برای بهترین دوستم.'],
      { en: 'Voor wie means for whom. To ask about a thing instead, use waarvoor (what for).', fa: 'برای پرسیدن «برای چه کسی» بگو voor wie. برای «برای چه چیزی» بگو waarvoor.' },
    ], [
      ['Waar houdt hij van?', 'What does he like?', 'به چی علاقه داره؟'],
      ['Hij houdt van muziek.', 'He likes music.', 'به موسیقی علاقه داره.'],
      { en: 'Houden van belongs together. Don’t lose van when you ask Waar houdt hij van?', fa: 'عبارت houden van را یک‌جا یاد بگیر. در سؤال هم van را در آخر نگه دار.' },
    ], [
      ['Is dit boek iets voor hem?', 'Would this book suit him?', 'این کتاب به دردش می‌خوره؟'],
      ['Ja, dat past bij hem.', 'Yes, that suits him.', 'آره، بهش میاد.'],
      { en: 'Iets voor mij means something for me. Say Dat is niets voor mij if it isn’t your thing.', fa: 'اگر چیزی مناسب تو نیست بگو Dat is niets voor mij یعنی «این به درد من نمی‌خوره».' },
    ],
  ]),
  lesson('flower', 'At the flower stall', 'گلفروشی', [
    [
      ['Welke bloemen vind je mooi?', 'Which flowers do you think are beautiful?', 'به نظرت کدوم گل‌ها قشنگن؟'],
      ['Ik vind tulpen mooi.', 'I think tulips are beautiful.', 'به نظرم لاله‌ها قشنگن.'],
      { en: 'With vinden, place the thing before your opinion: Ik vind + tulpen + mooi.', fa: 'برای نظر دادن با vinden اول چیزی را که درباره‌اش حرف می‌زنی و بعد صفت را بگو: Ik vind tulpen mooi.' },
    ], [
      ['De rode of de gele?', 'The red ones or the yellow ones?', 'قرمزها یا زردها؟'],
      ['De rode zijn mooier.', 'The red ones are prettier.', 'قرمزها قشنگ‌ترن.'],
      { en: 'If it’s clear you mean tulpen, de rode can stand for de rode tulpen.', fa: 'وقتی معلوم است از لاله حرف می‌زنی، می‌توانی به جای de rode tulpen فقط بگویی de rode.' },
    ], [
      ['Hoeveel kosten tien tulpen?', 'How much do ten tulips cost?', 'ده شاخه لاله چقدر می‌شه؟'],
      ['Acht euro voor een bos.', 'Eight euros for a bunch.', 'یک دسته هشت یورو.'],
      { en: 'One costs: Wat kost één tulp? Several cost: Wat kosten tien tulpen?', fa: 'برای یک لاله از kost استفاده کن. برای چند لاله فعل جمع kosten می‌آید.' },
    ],
  ]),
  lesson('umbrella', 'Changing plans', 'تغییر برنامه', [
    [
      ['Gaat de picknick nog door?', 'Is the picnic still on?', 'قرار پیک‌نیک هنوز سر جاشه؟'],
      ['Nee, want het regent.', 'No, because it’s raining.', 'نه، چون بارون میاد.'],
      { en: 'After want (because), keep normal word order: het regent.', fa: 'بعد از want به معنی «چون» ترتیب عادی کلمات حفظ می‌شود: het regent.' },
    ], [
      ['Kun je morgen in plaats van vandaag?', 'Can you make it tomorrow instead of today?', 'می‌تونی به جای امروز فردا بیای؟'],
      ['Morgen kan ik helaas niet.', 'Unfortunately, I can’t tomorrow.', 'متأسفانه فردا نمی‌تونم.'],
      { en: 'Use helaas to soften a refusal. Try Helaas kan ik niet.', fa: 'برای مؤدبانه رد کردن پیشنهاد از helaas یعنی «متأسفانه» استفاده کن: Helaas kan ik niet.' },
    ], [
      ['Hoe zit het met zondag?', 'How about Sunday?', 'یکشنبه چطوره؟'],
      ['Zondag komt goed uit.', 'Sunday works well for me.', 'یکشنبه برام مناسبه.'],
      { en: 'Goed uitkomen means to be convenient. Swap zondag for a day that suits you.', fa: 'عبارت goed uitkomen یعنی مناسب بودن از نظر زمان. به جای یکشنبه روز مناسب خودت را بگو.' },
    ],
  ]),
  lesson('car', 'A weekend away', 'سفر آخر هفته', [
    [
      ['Wat heb je gisteren gedaan?', 'What did you do yesterday?', 'دیروز چی کار کردی؟'],
      ['Ik ben naar zee gegaan.', 'I went to the seaside.', 'رفتم کنار دریا.'],
      { en: 'For a completed trip with gaan, use zijn plus gegaan: ik ben … gegaan.', fa: 'برای رفتن در گذشته با gaan از zijn و gegaan استفاده کن، مثل ik ben naar zee gegaan.' },
    ], [
      ['Hoe ben je daar gekomen?', 'How did you get there?', 'چطور به اونجا رسیدی؟'],
      ['We zijn met de auto gegaan.', 'We went by car.', 'با ماشین رفتیم.'],
      { en: 'Change ik ben to we zijn. The last word gegaan stays the same.', fa: 'برای «ما» به جای ik ben بگو we zijn. کلمهٔ آخر یعنی gegaan تغییر نمی‌کند.' },
    ], [
      ['Heb je daar gezwommen?', 'Did you swim there?', 'اونجا شنا هم کردی؟'],
      ['Nee, het water was te koud.', 'No, the water was too cold.', 'نه، آب زیادی سرد بود.'],
      { en: 'Was is the past of is. Compare het water is koud with het water was koud.', fa: 'گذشتهٔ is می‌شود was. مقایسه کن: het water is koud یعنی آب سرد است و het water was koud یعنی آب سرد بود.' },
    ],
  ]),
  lesson('bag', 'Lost and found', 'اشیای گمشده', [
    [
      ['Ik ben mijn tas kwijt.', 'I’ve lost my bag.', 'کیفم رو گم کردم.'],
      ['Hoe ziet hij eruit?', 'What does it look like?', 'چه شکلیه؟'],
      { en: 'Use ik ben … kwijt for a missing item. Try mijn sleutel (my key).', fa: 'برای چیزی که گم کردی بگو ik ben … kwijt. با mijn sleutel (کلیدم) تمرین کن.' },
    ], [
      ['Het is een zwarte tas.', 'It’s a black bag.', 'یه کیف مشکیه.'],
      ['Wat zit erin?', 'What’s in it?', 'توش چیه؟'],
      { en: 'Erin means in it. Compare in de tas with erin.', fa: 'واژهٔ erin یعنی «داخل آن». وقتی از کیف حرف زده‌ای، به جای in de tas بگو erin.' },
    ], [
      ['Mijn telefoon en mijn sleutels.', 'My phone and my keys.', 'گوشی و کلیدهام.'],
      ['We hebben uw tas gevonden.', 'We’ve found your bag.', 'کیفتون رو پیدا کردیم.'],
      { en: 'Vinden becomes gevonden after hebben. Keep gevonden at the end.', fa: 'برای گذشتهٔ vinden با hebben از gevonden استفاده کن. جای آن در انتهای جمله است.' },
    ],
  ]),
  lesson('pen', 'Learning a language', 'زبان یاد گرفتن', [
    [
      ['Hoe lang leer je al Nederlands?', 'How long have you been learning Dutch?', 'چند وقته هلندی یاد می‌گیری؟'],
      ['Ik leer het al drie maanden.', 'I’ve been learning it for three months.', 'سه ماهه دارم یادش می‌گیرم.'],
      { en: 'Al plus a duration works with the present tense for something still happening.', fa: 'برای کاری که هنوز ادامه دارد با فعل حال از al و مدت زمان استفاده کن.' },
    ], [
      ['Wat vind je moeilijk?', 'What do you find difficult?', 'چی برات سخته؟'],
      ['Ik vind de uitspraak moeilijk.', 'I find pronunciation difficult.', 'تلفظ برام سخته.'],
      { en: 'Swap moeilijk for makkelijk (easy). Try a whole sentence with lezen (reading).', fa: 'به جای moeilijk بگو makkelijk یعنی آسان. با lezen (خواندن) یک جملهٔ کامل بساز.' },
    ], [
      ['Wat doe je om te oefenen?', 'What do you do to practise?', 'برای تمرین چی کار می‌کنی؟'],
      ['Ik schrijf elke dag een zin.', 'I write a sentence every day.', 'هر روز یک جمله می‌نویسم.'],
      { en: 'Elke dag means every day. Say one new sentence about yourself before moving on.', fa: 'عبارت elke dag یعنی «هر روز». قبل از ادامه یک جملهٔ تازه دربارهٔ خودت بگو.' },
    ],
  ]),
  lesson('door', 'A delivery', 'تحویل بسته', [
    [
      ['Wie stond er voor de deur?', 'Who was at the door?', 'کی پشت در بود؟'],
      ['Het was de postbode.', 'It was the mail carrier.', 'پستچی بود.'],
      { en: 'Stond is the past of staat. In Dutch someone stands in front of the door: voor de deur.', fa: 'گذشتهٔ staat می‌شود stond. برای «پشت در» در هلندی می‌گوییم voor de deur یعنی جلوی در.' },
    ], [
      ['Heeft hij iets gebracht?', 'Did he bring anything?', 'چیزی آورد؟'],
      ['Een pakket voor de buren.', 'A parcel for the neighbours.', 'یه بسته برای همسایه‌ها.'],
      { en: 'Brengen has an irregular past participle: gebracht. Say Hij heeft een pakket gebracht.', fa: 'برای گذشتهٔ brengen شکل بی‌قاعدهٔ gebracht را یاد بگیر: Hij heeft een pakket gebracht.' },
    ], [
      ['Waarom ligt het hier?', 'Why is it here?', 'چرا اینجاست؟'],
      ['Omdat de buren niet thuis zijn.', 'Because the neighbours aren’t home.', 'چون همسایه‌ها خونه نیستن.'],
      { en: 'After omdat, send the verb to the end: omdat de buren niet thuis zijn.', fa: 'بعد از omdat به معنی «چون»، فعل به آخر می‌رود. دقت کن که zijn در انتهاست.' },
    ],
  ]),
  lesson('apple', 'Cooking together', 'آشپزی با هم', [
    [
      ['Wat gaan we maken?', 'What are we going to make?', 'چی می‌خوایم درست کنیم؟'],
      ['We gaan appeltaart maken.', 'We’re going to make apple pie.', 'می‌خوایم پای سیب درست کنیم.'],
      { en: 'Gaan + an action describes a plan. The action comes last: We gaan … maken.', fa: 'برای بیان برنامه از gaan استفاده کن. کاری که می‌خواهیم انجام بدهیم در آخر می‌آید: We gaan … maken.' },
    ], [
      ['Wat hebben we nodig?', 'What do we need?', 'چی لازم داریم؟'],
      ['We hebben nog drie appels nodig.', 'We still need three apples.', 'سه تا سیب دیگه لازم داریم.'],
      { en: 'Hebben … nodig means to need. Put the shopping item between the two words.', fa: 'برای «نیاز داشتن» از hebben و nodig استفاده کن و چیزی را که لازم داری بین آن دو بگذار.' },
    ], [
      ['Zal ik de appels wassen?', 'Shall I wash the apples?', 'سیب‌ها رو بشورم؟'],
      ['Ja, dan zet ik de oven aan.', 'Yes, then I’ll turn on the oven.', 'آره، پس من فر رو روشن می‌کنم.'],
      { en: 'After dan the subject follows the verb. Compare ik zet de oven aan and dan zet ik de oven aan.', fa: 'بعد از dan اول فعل و بعد فاعل می‌آید. مقایسه کن: ik zet de oven aan و dan zet ik de oven aan.' },
    ],
  ]),
  lesson('moon', 'How was your day?', 'روزت چطور بود؟', [
    [
      ['Hoe was je dag?', 'How was your day?', 'روزت چطور بود؟'],
      ['Het was druk, maar leuk.', 'It was busy but fun.', 'شلوغ بود ولی خوش گذشت.'],
      { en: 'Maar links two contrasting ideas. Try an adjective for your own day.', fa: 'واژهٔ maar یعنی «ولی» و دو نظر متفاوت را به هم وصل می‌کند. روز خودت را توصیف کن.' },
    ], [
      ['Wat heb je na het werk gedaan?', 'What did you do after work?', 'بعد از کار چی کار کردی؟'],
      ['Ik heb met een vriend gewandeld.', 'I went for a walk with a friend.', 'با یه دوست قدم زدم.'],
      { en: 'Here the activity is the focus: ik heb gewandeld. Compare a destination: ik ben naar huis gegaan.', fa: 'برای خود فعالیت بگو ik heb gewandeld. برای رفتن به مقصد مشخص با gaan بگو ik ben naar huis gegaan.' },
    ], [
      ['Ga je al naar bed?', 'Are you going to bed already?', 'به این زودی می‌ری بخوابی؟'],
      ['Ja, ik ben moe. Welterusten!', 'Yes, I’m tired. Good night!', 'آره، خسته‌ام. شب بخیر!'],
      { en: 'Welterusten is for going to sleep. Goedenavond is a greeting when you meet in the evening.', fa: 'قبل از خواب Welterusten بگو. برای سلام کردن در ابتدای شب از Goedenavond استفاده کن.' },
    ],
  ]),
  lesson('station', 'A missed connection', 'جا ماندن از قطار بعدی', [
    [
      ['Mijn trein heeft vertraging.', 'My train is delayed.', 'قطارم تأخیر داره.'],
      ['Hoeveel tijd heb je om over te stappen?', 'How much time do you have to change trains?', 'چقدر وقت داری قطار عوض کنی؟'],
      { en: 'Te sits inside a separable verb: overstappen becomes over te stappen.', fa: 'در فعل جداشدنی، te بین دو بخش قرار می‌گیرد: overstappen می‌شود over te stappen.' },
    ], [
      ['Ik ben bang dat ik mijn aansluiting mis.', 'I’m afraid I’ll miss my connection.', 'می‌ترسم به قطار بعدی نرسم.'],
      ['Er rijdt straks nog een trein.', 'There’s another train soon.', 'به‌زودی یه قطار دیگه هم میاد.'],
      { en: 'After dat, put the verb last: ik mis mijn aansluiting → dat ik mijn aansluiting mis.', fa: 'بعد از dat به معنی «که»، فعل به انتها می‌رود. به جایگاه mis دقت کن.' },
    ], [
      ['Weet je wanneer die vertrekt?', 'Do you know when that one leaves?', 'می‌دونی اون کی حرکت می‌کنه؟'],
      ['Volgens mij over een kwartier.', 'I think in fifteen minutes.', 'فکر کنم یه ربع دیگه.'],
      { en: 'In an indirect question use wanneer die vertrekt, not wanneer vertrekt die.', fa: 'در سؤال غیرمستقیم ترتیب فاعل و فعل را حفظ کن: wanneer die vertrekt.' },
    ],
  ]),
  lesson('bike', 'A flat tyre', 'پنچری دوچرخه', [
    [
      ['Mijn band is lek.', 'I have a flat tyre.', 'لاستیکم پنچر شده.'],
      ['Zal ik er even naar kijken?', 'Shall I take a quick look at it?', 'می‌خوای یه نگاهی بهش بندازم؟'],
      { en: 'Naar de band kijken can become ernaar kijken. Other words may come between er and naar.', fa: 'به جای naar de band می‌توانی ernaar بگویی. بین er و naar هم می‌توان کلمه آورد.' },
    ], [
      ['Kunt u de band vandaag repareren?', 'Can you fix the tyre today?', 'می‌تونید امروز لاستیک رو تعمیر کنید؟'],
      ['Alleen als u de fiets hier laat.', 'Only if you leave the bike here.', 'فقط اگه دوچرخه رو اینجا بذارید.'],
      { en: 'Als introduces a condition. Listen for laat at the end.', fa: 'اینجا als به معنی «اگر» است. به فعل laat در انتهای جملهٔ شرطی گوش کن.' },
    ], [
      ['Wanneer kan ik hem ophalen?', 'When can I pick it up?', 'کی می‌تونم بیام بگیرمش؟'],
      ['Hij is voor zes uur klaar.', 'It’ll be ready before six.', 'قبل از ساعت شش آماده‌ست.'],
      { en: 'Before six is voor zes uur. From six onward is vanaf zes uur.', fa: 'برای قبل از شش بگو voor zes uur و برای از ساعت شش به بعد بگو vanaf zes uur.' },
    ],
  ]),
  lesson('window', 'A noisy evening', 'سر و صدای شبانه', [
    [
      ['Mag ik even iets vragen?', 'May I ask you something?', 'می‌تونم چیزی بپرسم؟'],
      ['Ja, wat is er?', 'Yes, what’s the matter?', 'بله، چی شده؟'],
      { en: 'Before a delicate request, even makes the opening less abrupt.', fa: 'برای مطرح کردن درخواست حساس، even شروع صحبت را ملایم‌تر می‌کند.' },
    ], [
      ['Zou de muziek wat zachter kunnen?', 'Could the music be a bit quieter?', 'می‌شه صدای موسیقی کمی کمتر بشه؟'],
      ['Sorry, ik had het raam open.', 'Sorry, I had the window open.', 'ببخشید، پنجره رو باز گذاشته بودم.'],
      { en: 'Zou … kunnen? is softer than Kan …? Zacht here means quiet, not soft to touch.', fa: 'عبارت Zou … kunnen مؤدبانه‌تر از Kan است. اینجا zacht یعنی کم‌صدا.' },
    ], [
      ['Ik moet morgen vroeg op.', 'I have to get up early tomorrow.', 'فردا باید زود بیدار شم.'],
      ['Ik zet de muziek meteen zachter.', 'I’ll turn the music down right away.', 'الان صداش رو کم می‌کنم.'],
      { en: 'Ik moet vroeg op is everyday shorthand for Ik moet vroeg opstaan.', fa: 'در گفتار روزمره به جای Ik moet vroeg opstaan می‌گویند Ik moet vroeg op.' },
    ],
  ]),
  lesson('lamp', 'When the lights go out', 'قطع برق', [
    [
      ['Is bij jou de stroom ook uitgevallen?', 'Has your power gone out too?', 'برق خونهٔ تو هم رفته؟'],
      ['Ja, sinds een paar minuten.', 'Yes, for a few minutes now.', 'آره، چند دقیقه‌ست.'],
      { en: 'Uitvallen forms its participle with ge in the middle: uit + ge + vallen.', fa: 'در قسمت سوم فعل uitvallen، بخش ge وسط می‌آید: uit + ge + vallen.' },
    ], [
      ['Heb je ergens een kaars?', 'Do you have a candle somewhere?', 'یه جایی شمع داری؟'],
      ['Ja, in de keuken naast de koelkast.', 'Yes, in the kitchen next to the fridge.', 'آره، توی آشپزخونه کنار یخچال.'],
      { en: 'Ergens means somewhere, nergens means nowhere and overal means everywhere.', fa: 'مقایسه کن: ergens جایی، nergens هیچ‌جا، overal همه‌جا.' },
    ], [
      ['Ik zie buiten weer licht.', 'I see light outside again.', 'بیرون دوباره نور می‌بینم.'],
      ['Gelukkig werkt alles weer.', 'Luckily everything works again.', 'خوشبختانه همه‌چیز دوباره کار می‌کنه.'],
      { en: 'Alles takes a singular verb: alles werkt, even when it refers to many things.', fa: 'بعد از alles فعل مفرد می‌آید، حتی اگر منظور چند چیز باشد: alles werkt.' },
    ],
  ]),
  lesson('water', 'Calling the landlord', 'تماس با صاحبخانه', [
    [
      ['Er lekt water uit het plafond.', 'Water is leaking from the ceiling.', 'از سقف آب چکه می‌کنه.'],
      ['In welke kamer is dat?', 'Which room is that in?', 'توی کدوم اتاقه؟'],
      { en: 'Use er to introduce something new: Er lekt water. Er staat een fiets.', fa: 'برای معرفی چیز تازه از er استفاده کن. مثلاً Er staat een fiets یعنی یک دوچرخه آنجاست.' },
    ], [
      ['In de keuken, boven de tafel.', 'In the kitchen, above the table.', 'توی آشپزخونه، بالای میز.'],
      ['Ik bel meteen een loodgieter.', 'I’ll call a plumber immediately.', 'فوراً به لوله‌کش زنگ می‌زنم.'],
      { en: 'Boven de tafel means above the table. Op de tafel means on its surface.', fa: 'عبارت boven de tafel یعنی بالای میز، اما op de tafel یعنی روی سطح میز.' },
    ], [
      ['Kunt u laten weten hoe laat hij komt?', 'Could you let me know what time he’ll come?', 'می‌شه خبر بدید ساعت چند میاد؟'],
      ['Ik stuur u straks een bericht.', 'I’ll send you a message shortly.', 'تا کمی دیگه براتون پیام می‌فرستم.'],
      { en: 'Laten weten means to let someone know. In hoe laat hij komt, the verb comes last.', fa: 'عبارت laten weten یعنی خبر دادن. در سؤال غیرمستقیم hoe laat hij komt فعل در انتهاست.' },
    ],
  ]),
  lesson('glasses', 'At the optician’s', 'عینک‌سازی', [
    [
      ['Sinds kort zie ik minder goed.', 'Lately I haven’t been seeing as well.', 'تازگی‌ها به خوبی قبل نمی‌بینم.'],
      ['Heeft u vooral moeite met lezen?', 'Do you mainly have trouble reading?', 'بیشتر با خوندن مشکل دارید؟'],
      { en: 'Use moeite hebben met before an activity. Try Ik heb moeite met luisteren.', fa: 'برای سخت بودن کاری از moeite hebben met استفاده کن، مثلاً Ik heb moeite met luisteren.' },
    ], [
      ['Vooral als het donker is.', 'Especially when it’s dark.', 'به‌خصوص وقتی هوا تاریکه.'],
      ['Draagt u al een bril?', 'Do you already wear glasses?', 'الان هم عینک می‌زنید؟'],
      { en: 'A pair of glasses is singular in Dutch: een bril, de bril, mijn bril.', fa: 'عینک در هلندی مفرد است: een bril، de bril، mijn bril.' },
    ], [
      ['Alleen als ik achter de computer zit.', 'Only when I’m at the computer.', 'فقط وقتی پای کامپیوترم.'],
      ['Zullen we uw ogen testen?', 'Shall we test your eyes?', 'چشم‌هاتون رو معاینه کنیم؟'],
      { en: 'Achter de computer zitten literally means sitting behind the computer, but means using it.', fa: 'عبارت achter de computer zitten در گفتار یعنی پای کامپیوتر بودن.' },
    ],
  ]),
  lesson('interview', 'A job interview', 'مصاحبهٔ کاری', [
    [
      ['Waarom wilt u hier werken?', 'Why do you want to work here?', 'چرا می‌خواهید اینجا کار کنید؟'],
      ['Omdat ik graag met mensen werk.', 'Because I like working with people.', 'چون کار با مردم رو دوست دارم.'],
      { en: 'Answer waarom with omdat. Put werk after the rest of the reason.', fa: 'جواب چرا را با omdat شروع کن و فعل werk را بعد از بقیهٔ دلیل بیاور.' },
    ], [
      ['Heeft u al ervaring met dit werk?', 'Do you already have experience with this work?', 'قبلاً تجربهٔ این کار رو داشتید؟'],
      ['Ik heb twee jaar in een winkel gewerkt.', 'I worked in a shop for two years.', 'دو سال در فروشگاه کار کردم.'],
      { en: 'A finished period uses heb gewerkt. If you still work there: Ik werk er al twee jaar.', fa: 'برای دورهٔ تمام‌شده از heb gewerkt استفاده کن. اگر هنوز آنجایی بگو Ik werk er al twee jaar.' },
    ], [
      ['Wanneer zou u kunnen beginnen?', 'When would you be able to start?', 'کی می‌تونید شروع کنید؟'],
      ['Ik kan volgende maand beginnen.', 'I can start next month.', 'می‌تونم ماه آینده شروع کنم.'],
      { en: 'Zou u kunnen is polite. In your reply, a simple ik kan is enough.', fa: 'سؤال با zou u kunnen مؤدبانه است. برای جواب، همان ik kan کافی است.' },
    ],
  ]),
  lesson('team', 'A team meeting', 'جلسهٔ تیمی', [
    [
      ['Is iedereen er al?', 'Is everyone here yet?', 'همه اومدن؟'],
      ['We wachten nog op twee collega’s.', 'We’re still waiting for two colleagues.', 'هنوز منتظر دو همکار هستیم.'],
      { en: 'Dutch says wachten op, not wachten voor. Keep op with the verb as one unit.', fa: 'برای منتظر کسی بودن از wachten op استفاده کن، نه wachten voor.' },
    ], [
      ['Zullen we alvast beginnen?', 'Shall we get started in the meantime?', 'تا اون موقع شروع کنیم؟'],
      ['Laten we eerst de planning bespreken.', 'Let’s discuss the schedule first.', 'اول برنامه رو بررسی کنیم.'],
      { en: 'Laten we + verb is a suggestion. Try Laten we beginnen.', fa: 'برای پیشنهاد انجام کاری با هم بگو Laten we و بعد فعل، مثل Laten we beginnen.' },
    ], [
      ['Wie schrijft alles op?', 'Who’s writing everything down?', 'چه کسی همه‌چیز رو یادداشت می‌کنه؟'],
      ['Dat doe ik deze keer wel.', 'I’ll do that this time.', 'این دفعه من انجامش می‌دم.'],
      { en: 'Here wel makes the offer sound reassuring: I’ll take care of it.', fa: 'اینجا wel به پیشنهاد حس اطمینان می‌دهد، مثل «خودم انجامش می‌دم».' },
    ],
  ]),
  lesson('email', 'A missing attachment', 'پیوست جاافتاده', [
    [
      ['Heb je mijn mail ontvangen?', 'Did you receive my email?', 'ایمیلم به دستت رسید؟'],
      ['Ja, maar de bijlage ontbreekt.', 'Yes, but the attachment is missing.', 'آره، ولی پیوست نداره.'],
      { en: 'Ontvangen starts with ont-, so the past participle adds no ge-.', fa: 'چون ontvangen با ont شروع می‌شود، در قسمت سوم فعل ge نمی‌گیرد.' },
    ], [
      ['Kan je het bestand opnieuw sturen?', 'Can you send the file again?', 'می‌تونی فایل رو دوباره بفرستی؟'],
      ['Ik heb het net verstuurd.', 'I’ve just sent it.', 'همین الان فرستادمش.'],
      { en: 'Net with a completed action means just now. Opnieuw means again.', fa: 'واژهٔ net برای کاری که تمام شده یعنی «همین الان». واژهٔ opnieuw یعنی «دوباره».' },
    ], [
      ['Lukt het nu om het te openen?', 'Can you open it now?', 'الان می‌تونی بازش کنی؟'],
      ['Ja, nu kan ik alles lezen.', 'Yes, now I can read everything.', 'آره، حالا می‌تونم همه‌چیز رو بخونم.'],
      { en: 'Lukt het om … te …? asks whether someone is managing to do something.', fa: 'با Lukt het om … te … می‌پرسی که آیا طرف مقابل از پس کاری برمی‌آید.' },
    ],
  ]),
  lesson('course', 'Choosing a course', 'انتخاب دوره', [
    [
      ['Ik zoek een cursus voor beginners.', 'I’m looking for a course for beginners.', 'دنبال یک دوره برای مبتدی‌ها می‌گردم.'],
      ['Wilt u overdag of in de avond les?', 'Would you like daytime or evening classes?', 'روز می‌خواهید کلاس داشته باشید یا عصر؟'],
      { en: 'Overdag is one word for during the day. In de avond means in the evening.', fa: 'برای طول روز یک کلمه داریم: overdag. برای عصر می‌توانی بگویی in de avond.' },
    ], [
      ['Overdag ben ik aan het werk.', 'I’m at work during the day.', 'روزها سر کارم.'],
      ['Dan past de avondcursus beter bij u.', 'Then the evening course suits you better.', 'پس دورهٔ عصر براتون مناسب‌تره.'],
      { en: 'Beter is the irregular comparison of goed. The three forms are goed, beter, best.', fa: 'شکل مقایسه‌ای goed بی‌قاعده است: goed خوب، beter بهتر و best بهترین.' },
    ], [
      ['Hoe kan ik me inschrijven?', 'How can I register?', 'چطور می‌تونم ثبت‌نام کنم؟'],
      ['U kunt dit formulier invullen.', 'You can fill in this form.', 'می‌تونید این فرم رو پر کنید.'],
      { en: 'Inschrijven needs a reflexive pronoun here: ik schrijf me in, jij schrijft je in.', fa: 'برای ثبت‌نام کردن خودت از ضمیر بازتابی استفاده کن: ik schrijf me in و jij schrijft je in.' },
    ],
  ]),
  lesson('exam', 'Studying together', 'درس خواندن با هم', [
    [
      ['Ben je klaar voor de toets?', 'Are you ready for the test?', 'برای امتحان آماده‌ای؟'],
      ['Ik moet nog een hoofdstuk lezen.', 'I still have to read one chapter.', 'هنوز باید یک فصل بخونم.'],
      { en: 'Klaar voor means ready for. Klaar met means finished with.', fa: 'عبارت klaar voor یعنی آماده برای چیزی. عبارت klaar met یعنی کار را تمام کرده‌ای.' },
    ], [
      ['Zal ik je helpen met de grammatica?', 'Shall I help you with grammar?', 'می‌خوای توی دستور زبان کمکت کنم؟'],
      ['Ja, ik haal de regels door elkaar.', 'Yes, I mix up the rules.', 'آره، قواعد رو قاطی می‌کنم.'],
      { en: 'Door elkaar halen means to mix things up. Put the things between haal and door elkaar.', fa: 'برای قاطی کردن چیزها از door elkaar halen استفاده کن و مفعول را بعد از haal بگذار.' },
    ], [
      ['Wat helpt jou om iets te onthouden?', 'What helps you remember something?', 'چی کمکت می‌کنه چیزی یادت بمونه؟'],
      ['Ik bedenk er zelf een voorbeeld bij.', 'I come up with an example myself.', 'خودم براش یه مثال می‌سازم.'],
      { en: 'Zelf adds emphasis. Try inventing an example with a new word now.', fa: 'واژهٔ zelf برای تأکید بر «خودم» است. همین حالا با یک کلمهٔ تازه مثالی بساز.' },
    ],
  ]),
  lesson('shift', 'Swapping shifts', 'جابه‌جایی شیفت', [
    [
      ['Kun je vrijdag voor mij werken?', 'Can you work for me on Friday?', 'می‌تونی جمعه به جای من کار کنی؟'],
      ['Dat hangt van de tijd af.', 'That depends on the time.', 'بستگی به ساعتش داره.'],
      { en: 'Afhangen van splits: Het hangt van jou af means it depends on you.', fa: 'فعل afhangen van جدا می‌شود. عبارت Het hangt van jou af یعنی به تو بستگی دارد.' },
    ], [
      ['Mijn dienst begint om twee uur.', 'My shift starts at two.', 'شیفتم ساعت دو شروع می‌شه.'],
      ['Dan moet ik mijn dochter ophalen.', 'That’s when I have to pick up my daughter.', 'اون موقع باید برم دنبال دخترم.'],
      { en: 'Dan can refer back to a time. With a modal verb the full action ophalen comes last.', fa: 'واژهٔ dan به زمان جملهٔ قبل اشاره می‌کند. با moet فعل کامل ophalen آخر می‌آید.' },
    ], [
      ['Zou je om drie uur kunnen komen?', 'Could you come at three?', 'می‌تونی ساعت سه بیای؟'],
      ['Als dat mag, doe ik het graag.', 'If that’s allowed, I’d be happy to.', 'اگه اجازه باشه، با کمال میل.'],
      { en: 'The whole als clause takes position one. Start the next part with the verb: doe ik.', fa: 'کل بخش شرطی جایگاه اول را می‌گیرد. بخش دوم با فعل شروع می‌شود: doe ik.' },
    ],
  ]),
  lesson('museum', 'A museum visit', 'بازدید از موزه', [
    [
      ['Moeten we vooraf kaartjes kopen?', 'Do we need to buy tickets in advance?', 'باید از قبل بلیت بخریم؟'],
      ['Dat hoeft alleen in het weekend.', 'That’s only necessary at weekends.', 'فقط آخر هفته لازمه.'],
      { en: 'Hoeven often goes with a limit such as alleen, maar or niet.', fa: 'فعل hoeven معمولاً با واژه‌های محدودکننده مثل alleen، maar یا niet می‌آید.' },
    ], [
      ['Mag je binnen foto’s maken?', 'Are you allowed to take photos inside?', 'داخل اجازه داریم عکس بگیریم؟'],
      ['Ja, zolang je geen flits gebruikt.', 'Yes, as long as you don’t use flash.', 'بله، به شرطی که از فلاش استفاده نکنی.'],
      { en: 'Zolang introduces a condition here. The verb gebruikt comes at the end.', fa: 'اینجا zolang شرط را بیان می‌کند و فعل gebruikt در انتها می‌آید.' },
    ], [
      ['Hoe laat sluit het museum?', 'What time does the museum close?', 'موزه ساعت چند می‌بنده؟'],
      ['We hebben nog ruim een uur.', 'We still have over an hour.', 'هنوز بیشتر از یک ساعت وقت داریم.'],
      { en: 'Ruim een uur is more than an hour. Bijna een uur is less than an hour.', fa: 'عبارت ruim een uur یعنی بیش از یک ساعت، اما bijna een uur یعنی کمی کمتر از یک ساعت.' },
    ],
  ]),
  lesson('hotel', 'Checking in', 'پذیرش هتل', [
    [
      ['Ik heb een kamer gereserveerd.', 'I’ve booked a room.', 'یک اتاق رزرو کردم.'],
      ['Op welke naam staat de reservering?', 'What name is the booking under?', 'رزرو به چه اسمیه؟'],
      { en: 'A reservation is op naam van someone. Use that phrase before the name.', fa: 'برای رزرو به نام کسی از op naam van قبل از نام فرد استفاده کن.' },
    ], [
      ['Is het ontbijt bij de prijs inbegrepen?', 'Is breakfast included in the price?', 'صبحانه هم روی قیمت حساب شده؟'],
      ['Ja, u kunt vanaf zeven uur ontbijten.', 'Yes, you can have breakfast from seven.', 'بله، از ساعت هفت می‌تونید صبحانه بخورید.'],
      { en: 'Het ontbijt is a noun. Ontbijten is the verb: ik ontbijt, wij ontbijten.', fa: 'اسم صبحانه het ontbijt است و فعل صبحانه خوردن ontbijten: برای من ik ontbijt و برای ما wij ontbijten.' },
    ], [
      ['Kunnen we morgen wat later vertrekken?', 'Could we leave a little later tomorrow?', 'می‌شه فردا کمی دیرتر بریم؟'],
      ['U mag tot twaalf uur blijven.', 'You may stay until twelve.', 'می‌تونید تا ساعت دوازده بمونید.'],
      { en: 'Tot gives an end time. Vanaf gives a starting time.', fa: 'واژهٔ tot زمان پایان و vanaf زمان شروع را مشخص می‌کند.' },
    ],
  ]),
  lesson('market', 'At the market', 'در بازار', [
    [
      ['Mag ik een halve kilo tomaten?', 'Could I have half a kilo of tomatoes?', 'نیم کیلو گوجه‌فرنگی می‌دید؟'],
      ['Wilt u ook iets anders?', 'Would you like something else as well?', 'چیز دیگه‌ای هم می‌خواهید؟'],
      { en: 'Say een halve kilo, but een half uur. Kilo is a de word, uur a het word.', fa: 'برای نیم کیلو بگو een halve kilo، اما برای نیم ساعت een half uur. اولی de و دومی het می‌گیرد.' },
    ], [
      ['Welke appels zijn het zoetst?', 'Which apples are the sweetest?', 'کدوم سیب‌ها شیرین‌تر از همه هستن؟'],
      ['Deze zijn zoeter dan die daar.', 'These are sweeter than those over there.', 'این‌ها از اون‌ها شیرین‌ترن.'],
      { en: 'Compare two things with zoeter dan and pick the sweetest with het zoetst.', fa: 'برای مقایسهٔ دو چیز از zoeter dan و برای شیرین‌ترین از het zoetst استفاده کن.' },
    ], [
      ['Doe er maar vier bij.', 'Add four of those, please.', 'چهار تا از اون‌ها هم بذارید.'],
      ['Dan wordt het samen zeven euro.', 'That brings the total to seven euros.', 'پس روی هم می‌شه هفت یورو.'],
      { en: 'Er can stand for a noun you count. Ik wil er vier means I want four of them.', fa: 'اگر اسم قبلاً گفته شده، کنار عدد از er استفاده کن: Ik wil er vier یعنی چهار تا از آن‌ها می‌خواهم.' },
    ],
  ]),
  lesson('library', 'At the library', 'در کتابخانه', [
    [
      ['Ik wil graag lid worden.', 'I’d like to become a member.', 'می‌خوام عضو بشم.'],
      ['Heeft u een geldig identiteitsbewijs?', 'Do you have a valid ID?', 'مدرک شناسایی معتبر دارید؟'],
      { en: 'Lid worden is becoming a member. Lid zijn means you already belong.', fa: 'عبارت lid worden یعنی عضو شدن، اما lid zijn یعنی عضو بودن.' },
    ], [
      ['Hoeveel boeken mag ik tegelijk lenen?', 'How many books may I borrow at once?', 'همزمان چند کتاب می‌تونم امانت بگیرم؟'],
      ['U mag er maximaal tien meenemen.', 'You may take up to ten.', 'حداکثر ده تا می‌تونید ببرید.'],
      { en: 'Maximaal sets an upper limit; minimaal sets a lower one.', fa: 'واژهٔ maximaal یعنی حداکثر و minimaal یعنی حداقل.' },
    ], [
      ['Wat als ik een boek te laat terugbreng?', 'What if I return a book late?', 'اگه کتاب رو دیر پس بدم چی؟'],
      ['Dan betaalt u een kleine boete.', 'Then you pay a small fine.', 'اون وقت جریمهٔ کمی می‌دید.'],
      { en: 'In the als clause, terug and breng join back together at the end.', fa: 'در جملهٔ وابسته با als، دو قسمت terug و breng آخر جمله به هم می‌چسبند.' },
    ],
  ]),
  lesson('restaurant', 'Eating out', 'غذا خوردن بیرون', [
    [
      ['Heeft u een tafel voor twee personen?', 'Do you have a table for two?', 'برای دو نفر میز دارید؟'],
      ['Wilt u binnen of buiten zitten?', 'Would you like to sit inside or outside?', 'دوست دارید داخل بشینید یا بیرون؟'],
      { en: 'Binnen and buiten describe where. Naar binnen and naar buiten describe movement.', fa: 'برای محل از binnen و buiten و برای حرکت به آن سمت از naar binnen و naar buiten استفاده کن.' },
    ], [
      ['Wat raadt u ons aan?', 'What do you recommend to us?', 'چی به ما پیشنهاد می‌کنید؟'],
      ['De soep van vandaag is erg lekker.', 'Today’s soup is very tasty.', 'سوپ امروز خیلی خوشمزه‌ست.'],
      { en: 'Aanraden splits around u ons in the question. In a statement: Ik raad de soep aan.', fa: 'فعل aanraden جدا می‌شود. در جملهٔ خبری بگو Ik raad de soep aan یعنی سوپ را پیشنهاد می‌کنم.' },
    ], [
      ['Zit er vlees in de soep?', 'Is there meat in the soup?', 'توی سوپ گوشت هست؟'],
      ['Nee, hij is helemaal vegetarisch.', 'No, it’s entirely vegetarian.', 'نه، کاملاً گیاهیه.'],
      { en: 'Use Zit er … in …? to ask about ingredients. Try milk or cheese instead.', fa: 'برای پرسیدن مواد غذا از Zit er … in … استفاده کن. این بار به جای گوشت، شیر یا پنیر بگذار.' },
    ],
  ]),
  lesson('sport', 'Joining a club', 'عضویت در باشگاه', [
    [
      ['Ik wil graag meer bewegen.', 'I’d like to be more active.', 'دوست دارم بیشتر تحرک داشته باشم.'],
      ['Welke sport lijkt je leuk?', 'Which sport sounds fun to you?', 'به نظرت کدوم ورزش جالبه؟'],
      { en: 'Lijkt me leuk means it sounds appealing even if you haven’t tried it yet.', fa: 'وقتی هنوز چیزی را امتحان نکرده‌ای اما به نظرت جالب است بگو Lijkt me leuk.' },
    ], [
      ['Ik heb nog nooit getennist.', 'I’ve never played tennis before.', 'تا حالا تنیس بازی نکردم.'],
      ['Je kunt een gratis proefles volgen.', 'You can take a free trial lesson.', 'می‌تونی یه جلسهٔ آزمایشی رایگان بیای.'],
      { en: 'Nog nooit means never up to now. Nog niet means not yet.', fa: 'عبارت nog nooit یعنی تا حالا هیچ‌وقت و nog niet یعنی هنوز نه.' },
    ], [
      ['Moet ik zelf een racket meenemen?', 'Do I have to bring my own racket?', 'خودم باید راکت بیارم؟'],
      ['Nee, je hoeft niets mee te nemen.', 'No, you don’t need to bring anything.', 'نه، لازم نیست چیزی بیاری.'],
      { en: 'Don’t need to is niet hoeven te. Must not is niet mogen. These are not the same!', fa: 'برای «لازم نیست» از niet hoeven te استفاده کن. اما niet mogen یعنی «اجازه نداری».' },
    ],
  ]),
  lesson('rain', 'A rainy journey', 'سفر در باران', [
    [
      ['Waarom ben je zo laat?', 'Why are you so late?', 'چرا این‌قدر دیر اومدی؟'],
      ['Toen ik vertrok, begon het te regenen.', 'When I left, it started raining.', 'وقتی راه افتادم، بارون شروع شد.'],
      { en: 'For one event in the past use toen. Notice begon before het after the opening clause.', fa: 'برای یک اتفاق مشخص در گذشته از toen استفاده کن. بعد از بخش اول، فعل begon قبل از het می‌آید.' },
    ], [
      ['Ben je toch gaan fietsen?', 'Did you go by bike anyway?', 'با این حال با دوچرخه رفتی؟'],
      ['Nee, daarom nam ik de bus.', 'No, that’s why I took the bus.', 'نه، برای همین اتوبوس گرفتم.'],
      { en: 'Daarom gives the result. Omdat gives the reason. After daarom the verb comes next.', fa: 'واژهٔ daarom نتیجه را می‌گوید و omdat دلیل را. بعد از daarom بلافاصله فعل می‌آید.' },
    ], [
      ['Moest je lang wachten?', 'Did you have to wait long?', 'خیلی منتظر موندی؟'],
      ['Ja, de eerste bus was al weg.', 'Yes, the first bus had already left.', 'آره، اتوبوس اول رفته بود.'],
      { en: 'Moeten in the past: ik moest, we moesten. The other verb stays in the infinitive.', fa: 'گذشتهٔ moeten برای من moest و برای ما moesten است. فعل دوم به صورت مصدر می‌ماند.' },
    ],
  ]),
  lesson('tree', 'Growing up', 'دوران کودکی', [
    [
      ['Waar ben je opgegroeid?', 'Where did you grow up?', 'کجا بزرگ شدی؟'],
      ['In een klein dorp bij de bergen.', 'In a small village near the mountains.', 'در روستای کوچیکی نزدیک کوه‌ها.'],
      { en: 'Opgroeien uses zijn in the present perfect: ik ben opgegroeid.', fa: 'برای ساختن زمان حال کامل با فعل opgroeien از zijn استفاده کن: ik ben opgegroeid.' },
    ], [
      ['Wat deed je vroeger na school?', 'What did you use to do after school?', 'قدیم‌ها بعد از مدرسه چی کار می‌کردی؟'],
      ['We speelden vaak buiten.', 'We often played outside.', 'اغلب بیرون بازی می‌کردیم.'],
      { en: 'For a repeated past activity, use the simple past: ik speelde, wij speelden.', fa: 'برای کار تکراری در گذشته از گذشتهٔ ساده استفاده کن: ik speelde و wij speelden.' },
    ], [
      ['Zou je graag terug willen gaan?', 'Would you like to go back?', 'دلت می‌خواد برگردی؟'],
      ['Ja, ik mis vooral de rust.', 'Yes, what I miss most is the peace.', 'آره، بیشتر از همه دلم برای آرامشش تنگ شده.'],
      { en: 'Dutch missen takes a direct object: ik mis mijn familie, without a preposition.', fa: 'برخلاف «دلم برای ... تنگ شده» در فارسی، بعد از mis حرف اضافه نمی‌آید: ik mis mijn familie.' },
    ],
  ]),
  lesson('bridge', 'City or village?', 'شهر یا روستا؟', [
    [
      ['Woon je liever in de stad of op het platteland?', 'Would you rather live in the city or the countryside?', 'ترجیح می‌دی در شهر زندگی کنی یا روستا؟'],
      ['Ik woon het liefst in de stad.', 'I like living in the city best.', 'بیشتر از همه زندگی در شهر رو دوست دارم.'],
      { en: 'For preferences use graag, liever, het liefst: gladly, rather, most of all.', fa: 'برای علاقه، ترجیح و بیشترین علاقه به ترتیب از graag، liever و het liefst استفاده کن.' },
    ], [
      ['Wat vind je daar zo fijn aan?', 'What do you like so much about it?', 'چی رو انقدر در موردش دوست داری؟'],
      ['Ik kan overal naartoe fietsen.', 'I can cycle everywhere.', 'همه‌جا می‌تونم با دوچرخه برم.'],
      { en: 'Overal is everywhere. Add naartoe when talking about going to those places.', fa: 'واژهٔ overal یعنی همه‌جا. برای رفتن به آن مکان‌ها naartoe را اضافه کن.' },
    ], [
      ['Heb je geen last van het verkeer?', 'Doesn’t the traffic bother you?', 'ترافیک اذیتت نمی‌کنه؟'],
      ['Soms wel, maar alleen in de ochtend.', 'Sometimes, but only in the morning.', 'گاهی چرا، ولی فقط صبح‌ها.'],
      { en: 'Wel can contradict a negative question. Soms wel means yes, sometimes it is.', fa: 'برای مخالفت با سؤال منفی از wel استفاده کن. اینجا Soms wel یعنی «گاهی چرا».' },
    ],
  ]),
  lesson('cat', 'Looking after a pet', 'مراقبت از حیوان خانگی', [
    [
      ['Kun je tijdens mijn vakantie op de kat passen?', 'Can you look after the cat during my holiday?', 'می‌تونی وقتی سفرم از گربه مراقبت کنی؟'],
      ['Ja, hoe vaak moet ik langskomen?', 'Yes, how often should I come by?', 'آره، هر چند وقت باید سر بزنم؟'],
      { en: 'Tijdens goes before a noun: tijdens de vakantie. Terwijl introduces a whole clause.', fa: 'بعد از tijdens اسم می‌آید، مثل tijdens de vakantie. بعد از terwijl یک جمله می‌آید.' },
    ], [
      ['Eén keer per dag is genoeg.', 'Once a day is enough.', 'روزی یک بار کافیه.'],
      ['Hoeveel eten krijgt ze?', 'How much food does she get?', 'چقدر غذا می‌خوره؟'],
      { en: 'Use keer for frequency: twee keer per week, drie keer per maand.', fa: 'برای تعداد دفعات از keer استفاده کن: twee keer per week یعنی هفته‌ای دو بار.' },
    ], [
      ['Geef haar elke ochtend een klein bakje.', 'Give her a small bowl every morning.', 'هر صبح یه کاسهٔ کوچیک بهش بده.'],
      ['Ik zal ook het water verversen.', 'I’ll change the water too.', 'آبش رو هم عوض می‌کنم.'],
      { en: 'Haar is the person or animal receiving something. Compare geef hem and geef haar.', fa: 'واژهٔ haar اینجا به دریافت‌کنندهٔ مؤنث اشاره دارد. مقایسه کن: geef hem و geef haar.' },
    ],
  ]),
  lesson('bird', 'A surprise outdoors', 'اتفاقی در طبیعت', [
    [
      ['Weet je wat ik vanochtend zag?', 'Do you know what I saw this morning?', 'می‌دونی امروز صبح چی دیدم؟'],
      ['Vertel, ik ben benieuwd.', 'Tell me, I’m curious.', 'بگو، کنجکاوم بدونم.'],
      { en: 'Zien changes vowel in the past: ik zag, wij zagen. Vanochtend is this morning.', fa: 'در گذشتهٔ zien واکه عوض می‌شود: ik zag و wij zagen. واژهٔ vanochtend یعنی امروز صبح.' },
    ], [
      ['Er zat een vogel op mijn balkon.', 'There was a bird on my balcony.', 'یک پرنده روی بالکنم نشسته بود.'],
      ['Wat voor vogel was het?', 'What kind of bird was it?', 'چه جور پرنده‌ای بود؟'],
      { en: 'Wat voor asks about the kind. Welke asks you to choose which one.', fa: 'با wat voor دربارهٔ نوع می‌پرسی. با welke از بین چند مورد انتخاب می‌کنی.' },
    ], [
      ['Ik wilde een foto maken.', 'I wanted to take a photo.', 'می‌خواستم عکس بگیرم.'],
      ['Maar toen vloog hij zeker weg?', 'But then he flew away, I suppose?', 'ولی حتماً اون موقع پرید و رفت؟'],
      { en: 'Wegvliegen separates in the past too: hij vloog weg. Here zeker checks a guess.', fa: 'فعل wegvliegen در گذشته هم جدا می‌شود: hij vloog weg. اینجا zeker برای تأیید یک حدس است.' },
    ],
  ]),
  lesson('future', 'Looking ahead', 'برنامه‌های آینده', [
    [
      ['Wat wil je dit jaar bereiken?', 'What do you want to achieve this year?', 'امسال می‌خوای به چی برسی؟'],
      ['Ik wil zonder hulp een gesprek voeren.', 'I want to have a conversation without help.', 'می‌خوام بدون کمک مکالمه کنم.'],
      { en: 'Learn een gesprek voeren as one expression: to have a conversation.', fa: 'عبارت een gesprek voeren را یک‌جا یاد بگیر. معنی آن «گفت‌وگو کردن» است.' },
    ], [
      ['Hoe ga je dat aanpakken?', 'How are you going to approach that?', 'می‌خوای چطور این کار رو انجام بدی؟'],
      ['Ik ga elke dag met iemand praten.', 'I’m going to talk to someone every day.', 'می‌خوام هر روز با یه نفر حرف بزنم.'],
      { en: 'Iemand means someone. Niemand means no one. Met niemand needs no extra niet.', fa: 'واژهٔ iemand یعنی یک نفر و niemand یعنی هیچ‌کس. کنار met niemand دیگر niet نمی‌آید.' },
    ], [
      ['Wat doe je als je een woord niet weet?', 'What do you do if you don’t know a word?', 'اگه کلمه‌ای رو ندونی چی کار می‌کنی؟'],
      ['Dan leg ik uit wat ik bedoel.', 'Then I explain what I mean.', 'اون وقت منظورم رو توضیح می‌دم.'],
      { en: 'Try it now. Describe a bicycle without saying fiets: it has two wheels and you ride it.', fa: 'حالا امتحان کن. بدون گفتن fiets دوچرخه را توصیف کن: دو چرخ دارد و سوارش می‌شوی.' },
    ],
  ]),
]

export const levels = [
  { id: 'A0', en: 'Beginner', fa: 'مقدماتی', start: 0, end: 12 },
  { id: 'A1', en: 'Everyday Dutch', fa: 'هلندی روزمره', start: 12, end: 36 },
  { id: 'A2', en: 'In conversation', fa: 'مکالمه', start: 36, end: 60 },
] as const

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
  word('door', ['de deur', 'door', 'در'], ['Doe de deur dicht.', 'Close the door.', 'در رو ببند.']),
  word('key', ['de sleutel', 'key', 'کلید'], ['Hier is de sleutel.', 'Here’s the key.', 'این هم کلید.']),
  word('window', ['het raam', 'window', 'پنجره'], ['Het raam staat open.', 'The window is open.', 'پنجره بازه.']),
  word('bed', ['het bed', 'bed', 'تخت‌خواب'], ['Ik lig in bed.', 'I’m lying in bed.', 'توی تخت دراز کشیدم.']),
  word('chair', ['de stoel', 'chair', 'صندلی'], ['De stoel staat bij het raam.', 'The chair is by the window.', 'صندلی کنار پنجره‌ست.']),
  word('table', ['de tafel', 'table', 'میز'], ['De tafel is rond.', 'The table is round.', 'میز گرده.']),
  word('lamp', ['de lamp', 'lamp', 'چراغ'], ['Doe de lamp aan.', 'Turn on the lamp.', 'چراغ رو روشن کن.']),
  word('tea', ['de thee', 'tea', 'چای'], ['De thee is nog heet.', 'The tea is still hot.', 'چای هنوز داغه.']),
  word('milk', ['de melk', 'milk', 'شیر'], ['Wil je melk in je koffie?', 'Would you like milk in your coffee?', 'توی قهوه‌ات شیر می‌خوای؟']),
  word('bread', ['het brood', 'bread', 'نان'], ['Het brood is vers.', 'The bread is fresh.', 'نان تازه‌ست.']),
  word('apple', ['de appel', 'apple', 'سیب'], ['Ik eet een appel.', 'I’m eating an apple.', 'دارم سیب می‌خورم.']),
  word('cheese', ['de kaas', 'cheese', 'پنیر'], ['Mag ik een plakje kaas?', 'May I have a slice of cheese?', 'می‌شه یه ورق پنیر بدید؟']),
  word('egg', ['het ei', 'egg', 'تخم‌مرغ'], ['Het ei is gekookt.', 'The egg is boiled.', 'تخم‌مرغ آب‌پز شده.']),
  word('water', ['het water', 'water', 'آب'], ['Ik wil een glas water.', 'I’d like a glass of water.', 'یه لیوان آب می‌خوام.']),
  word('bus', ['de bus', 'bus', 'اتوبوس'], ['De bus komt eraan.', 'The bus is coming.', 'اتوبوس داره میاد.']),
  word('car', ['de auto', 'car', 'ماشین'], ['De auto staat buiten.', 'The car is outside.', 'ماشین بیرونه.']),
  word('store', ['de winkel', 'shop', 'فروشگاه'], ['De winkel is vandaag dicht.', 'The shop is closed today.', 'فروشگاه امروز بسته‌ست.']),
  word('park', ['het park', 'park', 'پارک'], ['We lopen door het park.', 'We’re walking through the park.', 'داریم از توی پارک رد می‌شیم.']),
  word('bridge', ['de brug', 'bridge', 'پل'], ['We fietsen over de brug.', 'We cycle across the bridge.', 'با دوچرخه از روی پل رد می‌شیم.']),
  word('station', ['het station', 'station', 'ایستگاه قطار'], ['Het station is vlakbij.', 'The station is very close.', 'ایستگاه قطار خیلی نزدیکه.']),
  word('phone', ['de telefoon', 'phone', 'تلفن'], ['De telefoon gaat.', 'The phone is ringing.', 'تلفن داره زنگ می‌خوره.']),
  word('bag', ['de tas', 'bag', 'کیف'], ['Mijn tas is zwaar.', 'My bag is heavy.', 'کیفم سنگینه.']),
  word('book', ['het boek', 'book', 'کتاب'], ['Ik lees een goed boek.', 'I’m reading a good book.', 'دارم یه کتاب خوب می‌خونم.']),
  word('pen', ['de pen', 'pen', 'خودکار'], ['Mag ik je pen lenen?', 'May I borrow your pen?', 'می‌تونم خودکارت رو قرض بگیرم؟']),
  word('shoes', ['de schoen', 'shoe', 'کفش'], ['Ik mis een schoen.', 'I’m missing a shoe.', 'یکی از کفش‌هام نیست.']),
  word('coat', ['de jas', 'coat', 'کت'], ['Ik hang mijn jas op.', 'I hang up my coat.', 'کتم رو آویزون می‌کنم.']),
  word('moon', ['de volle maan', 'full moon', 'ماه کامل'], ['Ik zie de volle maan.', 'I can see the full moon.', 'ماه کامل رو می‌بینم.']),
  word('rain', ['de regen', 'rain', 'باران'], ['Ik hoor de regen.', 'I can hear the rain.', 'صدای بارون رو می‌شنوم.']),
  word('flower', ['de bloem', 'flower', 'گل'], ['Deze bloem ruikt lekker.', 'This flower smells lovely.', 'این گل بوی خوبی می‌ده.']),
  word('tree', ['de boom', 'tree', 'درخت'], ['We zitten onder een boom.', 'We’re sitting under a tree.', 'زیر یه درخت نشستیم.']),
  word('dog', ['de hond', 'dog', 'سگ'], ['De hond slaapt.', 'The dog is sleeping.', 'سگ خوابه.']),
  word('cat', ['de kat', 'cat', 'گربه'], ['De kat ligt op de bank.', 'The cat is lying on the sofa.', 'گربه روی مبل دراز کشیده.']),
  word('bird', ['de vogel', 'bird', 'پرنده'], ['Er zit een vogel in de boom.', 'There’s a bird in the tree.', 'یه پرنده روی درخته.']),
  word('calendar', ['de kalender', 'calendar', 'تقویم'], ['Kijk op de kalender.', 'Look at the calendar.', 'به تقویم نگاه کن.']),
  word('letter', ['de brief', 'letter', 'نامه'], ['Deze brief is voor jou.', 'This letter is for you.', 'این نامه برای توئه.']),
  word('computer', ['de computer', 'computer', 'رایانه'], ['Mijn computer is kapot.', 'My computer is broken.', 'کامپیوترم خرابه.']),
  word('card', ['de pinpas', 'debit card', 'کارت بانکی'], ['Ik betaal met mijn pinpas.', 'I pay with my debit card.', 'با کارت بانکیم پرداخت می‌کنم.']),
  word('glasses', ['de bril', 'glasses', 'عینک'], ['Ik draag een bril.', 'I wear glasses.', 'عینک می‌زنم.']),
  word('umbrella', ['de paraplu', 'umbrella', 'چتر'], ['Neem je paraplu mee.', 'Take your umbrella with you.', 'چترت رو با خودت ببر.']),
  word('gift', ['het cadeau', 'present', 'هدیه'], ['Ik pak het cadeau in.', 'I wrap the present.', 'هدیه رو کادو می‌کنم.']),
  word('cake', ['de taart', 'cake', 'کیک'], ['De taart is klaar.', 'The cake is ready.', 'کیک آماده‌ست.']),
]

function topic(id: string, en: string, fa: string, items: string[]) {
  return { id, en, fa, words: items.map(art => words.find(w => w.art === art)!) }
}

export const topics = [
  topic('home', 'Home', 'خانه', ['home', 'door', 'key', 'window', 'bed', 'chair', 'table', 'lamp']),
  topic('food', 'Food & drink', 'خوردنی و نوشیدنی', ['coffee', 'tea', 'milk', 'bread', 'apple', 'cheese', 'egg', 'water']),
  topic('town', 'Around town', 'در شهر', ['bike', 'train', 'bus', 'car', 'store', 'park', 'bridge', 'station']),
  topic('things', 'Belongings', 'وسایل شخصی', ['clock', 'basket', 'phone', 'bag', 'book', 'pen', 'shoes', 'coat']),
  topic('nature', 'Nature', 'طبیعت', ['sun', 'moon', 'rain', 'flower', 'tree', 'dog', 'cat', 'bird']),
  topic('daily', 'Daily objects', 'وسایل روزمره', ['calendar', 'letter', 'computer', 'card', 'glasses', 'umbrella', 'gift', 'cake']),
]

function contrast(spelling: string, a: Line, b: Line, en: string, fa: string) {
  return {
    spelling, en, fa,
    pair: [a, b].map(([word, english, persian]) => ({
      id: `sound-${word}`, word, nl: `Ik zeg ${word}.`, en: `I say “${english}”.`, fa: `می‌گویم «${persian}».`,
    })),
  }
}

export const sounds = [
  contrast('a · aa', ['man', 'man', 'مرد'], ['maan', 'moon', 'ماه'],
    'Keep a short and a little further back. For aa open your mouth wider and hold the sound longer.',
    'صدای a را کوتاه و کمی عقب‌تر بگو. برای aa دهان را بازتر کن و صدا را بیشتر بکش.'),
  contrast('i · ie', ['vis', 'fish', 'ماهی'], ['vies', 'dirty', 'کثیف'],
    'Relax your tongue for i as in “sit”. For ie, move it forward and higher, close to Persian «ای».',
    'برای i مثل واکهٔ sit در انگلیسی زبان را شل کن. برای ie زبان را جلوتر و بالاتر ببر، نزدیک به «ای» فارسی.'),
  contrast('o · oo', ['pot', 'pot', 'ظرف'], ['poot', 'animal leg', 'پای حیوان'],
    'Keep o short and open. Round your lips more for oo and let it glide slightly. Dutch oo is not the English oo in “food”.',
    'واکهٔ o را کوتاه بگو. برای oo لب‌ها را گردتر کن و صدای «اُ» را بکش. آن را مثل oo انگلیسی در food نخوان.'),
  contrast('e · ee', ['bed', 'bed', 'تخت'], ['beet', 'bite', 'گازگرفتگی'],
    'Open your mouth a little more for e. For ee start higher and glide gently. Final d in bed sounds like t.',
    'برای e دهان را کمی بیشتر باز کن. برای ee زبان را بالاتر ببر و صدا را کمی بکش. حرف d در آخر bed مثل t شنیده می‌شود.'),
  contrast('uu · oe', ['vuur', 'fire', 'آتش'], ['voer', 'animal feed', 'خوراک حیوانات'],
    'For uu, say Persian «ای» and round your lips without moving your tongue back. For oe move the tongue back as in «او».',
    'برای uu صدای «ای» بساز و بدون عقب بردن زبان لب‌ها را گرد کن. برای oe مثل «او» زبان را عقب ببر.'),
  contrast('ij · ui', ['pijn', 'pain', 'درد'], ['puin', 'rubble', 'آوار'],
    'For ij glide toward an “i” sound. For ui start open with rounded lips, then close toward uu. Ei and ij sound alike.',
    'برای ij صدا را به سمت «ای» ببر. برای ui با دهان باز و لب‌های گرد شروع کن و به سمت uu برو. صدای ei و ij یکسان است.'),
  contrast('oo · ou', ['boot', 'boat', 'قایق'], ['hout', 'wood', 'چوب'],
    'For oo keep the vowel fairly steady. For ou start more open and move toward oe. Dutch au normally sounds like ou.',
    'برای oo صدا را نسبتاً ثابت نگه دار. برای ou با دهان بازتر شروع کن و به سمت oe برو. صدای au معمولاً مثل ou است.'),
  contrast('u · ui', ['lus', 'loop', 'حلقه'], ['luis', 'louse', 'شپش'],
    'Keep u short, with relaxed rounded lips. Ui is a moving sound: start open and finish with rounded lips further forward.',
    'برای u لب‌ها را گرد و شل نگه دار و صدا را کوتاه بگو. برای ui از صدای باز شروع کن و در انتها لب‌های گرد را جلو ببر.'),
]

const coursePhrases = [
  ...lessons.flatMap(l => l.phrases),
  ...words.flatMap(w => [w.noun, w.example]),
  ...sounds.flatMap(s => s.pair),
]

export const places = [
  { id: 'cafe', en: 'Café', fa: 'کافه', pins: [['bike', 27, 76], ['window', 55, 32], ['coffee', 73, 57]] },
  { id: 'bakery', en: 'Bakery', fa: 'نانوایی', pins: [['apple', 34, 64], ['bread', 51, 65], ['cake', 68, 64]] },
  { id: 'market', en: 'Market', fa: 'بازار', pins: [['bread', 28, 66], ['apple', 47, 68], ['flower', 74, 77]] },
  { id: 'bookshop', en: 'Bookshop', fa: 'کتاب‌فروشی', pins: [['book', 38, 67], ['calendar', 52, 67], ['card', 67, 67]] },
  { id: 'pharmacy', en: 'Pharmacy', fa: 'داروخانه', pins: [['glasses', 35, 66], ['water', 51, 66], ['tea', 67, 66]] },
  { id: 'station', en: 'Station', fa: 'ایستگاه', pins: [['train', 27, 80], ['clock', 53, 27], ['lamp', 79, 65]] },
] as const

export type Place = typeof places[number]
type Speech = Line | string
type Alternatives = [Speech, Speech, Speech]
type Cue = Speech | { after: Alternatives }
type Turn = [cue: Cue, replies: Alternatives, tip: Text]

function scene(level: typeof levels[number]['id'], place: Place['id'], en: string, fa: string,
  script: [Turn, Turn, Turn], closing: Cue, variation?: string) {
  const id = `${place}${variation ? `-${variation}` : ''}-${level.toLowerCase()}`
  // A lesson ID reuses its recording and review history. Odd clip numbers are the local's voice.
  function line(input: Speech, step: number, voice: number) {
    if (typeof input !== 'string') return phrase(`scene-${id}-${step}-${voice}`, input)
    const existing = coursePhrases.find(p => p.id === input)
    if (!existing) throw new Error(`Unknown line in ${id}: ${input}`)
    return existing
  }
  function cues(cue: Cue, step: number) {
    const lines = typeof cue === 'object' && 'after' in cue ? cue.after : [cue]
    return lines.map((text, i) => line(text, step, 2 * i + 1))
  }
  const turns = script.map(([cue, replies, tip], i) => ({
    prompts: cues(cue, i + 1),
    replies: replies.map((text, j) => line(text, i + 1, 2 * j + 2)),
    tip,
  }))
  return { id, level, place, en, fa, turns, closing: cues(closing, script.length + 1) }
}

export const scenes = [
  scene('A0', 'cafe', 'Order a drink', 'سفارش نوشیدنی', [
    ['coffee-1', [
      'coffee-2',
      ['Een thee, graag.', 'A tea, please.', 'یک چای، لطفاً.'],
      ['Twee kopjes koffie, graag.', 'Two cups of coffee, please.', 'دو فنجان قهوه، لطفاً.'],
    ], { en: 'Put graag after your order. Swap koffie for thee and the rest stays the same.', fa: 'بعد از سفارش بگو graag. برای چای فقط به جای koffie بگو thee.' }],
    [{ after: [
      'coffee-3',
      ['Wilt u melk of suiker in uw thee?', 'Would you like milk or sugar in your tea?', 'توی چای شیر یا شکر می‌خواهید؟'],
      ['Voor allebei melk of suiker?', 'Milk or sugar for both?', 'برای هر دو شیر یا شکر؟'],
    ] }, [
      'coffee-4',
      ['Met melk, graag.', 'With milk, please.', 'با شیر، لطفاً.'],
      ['Met melk en suiker, graag.', 'With milk and sugar, please.', 'با شیر و شکر، لطفاً.'],
    ], { en: 'Met adds something. Zonder leaves it out. Try saying both with suiker.', fa: 'با met چیزی اضافه می‌کنی و با zonder آن را حذف می‌کنی. هر دو را با suiker بگو.' }],
    ['coffee-5', [
      'coffee-6',
      ['Ja, een stuk appeltaart.', 'Yes, a slice of apple pie.', 'بله، یک تکه پای سیب.'],
      ['Ja, een glas water.', 'Yes, a glass of water.', 'بله، یک لیوان آب.'],
    ], { en: 'At a counter, Anders nog iets? is your cue to add something or finish with Nee, bedankt.', fa: 'وقتی فروشنده می‌گوید Anders nog iets? می‌توانی چیز دیگری بخواهی یا با Nee, bedankt سفارش را تمام کنی.' }],
  ], { after: [
    ['Alstublieft. Fijne dag!', 'Here you go. Have a nice day!', 'بفرمایید. روز خوبی داشته باشید!'],
    ['De appeltaart komt er zo aan.', 'The apple pie will be right out.', 'پای سیب رو الان میارم.'],
    ['Natuurlijk, hier is uw water.', 'Of course, here’s your water.', 'حتماً، این هم آب شما.'],
  ] }),
  scene('A0', 'market', 'Buy fresh bread', 'خرید نان تازه', [
    [['Welk brood wilt u?', 'Which bread would you like?', 'چه نانی می‌خواهید؟'], [
      ['Een bruin brood, graag.', 'A loaf of brown bread, please.', 'یک نان قهوه‌ای، لطفاً.'],
      ['Een wit brood, graag.', 'A loaf of white bread, please.', 'یک نان سفید، لطفاً.'],
      ['Een volkorenbrood, graag.', 'A wholemeal loaf, please.', 'یک نان سبوس‌دار، لطفاً.'],
    ], { en: 'Wit is white, bruin is brown. Ask for volkoren if you want whole grain.', fa: 'سفید می‌شود wit و قهوه‌ای bruin. برای نان سبوس‌دار بگو volkoren.' }],
    [['Zal ik het snijden?', 'Shall I slice it?', 'برش بزنم؟'], [
      ['Ja, graag in sneetjes.', 'Yes, in slices, please.', 'بله، لطفاً ورقه‌ورقه کنید.'],
      ['Nee, liever niet.', 'No, I’d rather not.', 'نه، ترجیح می‌دم نه.'],
      ['Alleen doormidden, graag.', 'Just cut it in half, please.', 'فقط نصفش کنید، لطفاً.'],
    ], { en: 'A sneetje is a slice of bread. Twee sneetjes brood is two slices, not two loaves.', fa: 'یک برش نان می‌شود een sneetje. منظور از twee sneetjes brood دو برش است، نه دو نان.' }],
    [['Wilt u er een tasje bij?', 'Would you like a bag with that?', 'کیسه هم می‌خواهید؟'], [
      ['Nee, ik heb een tas.', 'No, I have a bag.', 'نه، کیف دارم.'],
      ['Ja, een papieren tas, graag.', 'Yes, a paper bag, please.', 'بله، یک کیسهٔ کاغذی، لطفاً.'],
      ['Ja, twee tasjes, graag.', 'Yes, two bags, please.', 'بله، دو کیسه، لطفاً.'],
    ], { en: 'Tas becomes tasje for a little bag. Listen for er … bij when someone offers an extra.', fa: 'به کیف کوچک می‌گویند tasje. وقتی چیز اضافه‌ای پیشنهاد می‌کنند به er … bij گوش کن.' }],
  ], ['Alstublieft, dat is drie euro.', 'Here you are, that’s three euros.', 'بفرمایید، می‌شه سه یورو.']),
  scene('A0', 'station', 'Buy a train ticket', 'خرید بلیت قطار', [
    ['train-1', [
      'train-2',
      ['Naar Den Haag.', 'To The Hague.', 'به لاهه.'],
      ['Naar Rotterdam.', 'To Rotterdam.', 'به روتردام.'],
    ], { en: 'Listen for naartoe. Answer with naar and your destination. Try your own town.', fa: 'وقتی naartoe می‌شنوی، با naar و مقصد جواب بده. این بار شهر خودت را بگو.' }],
    ['train-3', [
      'train-4',
      ['Een enkele reis, graag.', 'A one-way ticket, please.', 'یک بلیت یک‌طرفه، لطفاً.'],
      ['Een retour voor twee personen, graag.', 'A return for two people, please.', 'بلیت رفت‌وبرگشت برای دو نفر، لطفاً.'],
    ], { en: 'Enkele reis takes you there. Retour brings you back too. Add voor twee personen for two people.', fa: 'برای رفت بگو enkele reis و برای رفت‌وبرگشت بگو retour. برای دو نفر اضافه کن voor twee personen.' }],
    [['Hoe wilt u betalen?', 'How would you like to pay?', 'چطور پرداخت می‌کنید؟'], [
      'basket-6',
      ['Ik betaal contant.', 'I’ll pay in cash.', 'نقدی پرداخت می‌کنم.'],
      ['Met mijn telefoon, graag.', 'With my phone, please.', 'با گوشی‌ام، لطفاً.'],
    ], { en: 'In Dutch shops pinnen means paying by card. For cash, say contant.', fa: 'در فروشگاه pinnen یعنی پرداخت با کارت. برای پرداخت نقدی بگو contant.' }],
  ], ['Alstublieft. Goede reis!', 'Here you go. Have a good trip!', 'بفرمایید. سفر خوبی داشته باشید!']),
  scene('A1', 'cafe', 'Settle the bill', 'پرداخت صورت‌حساب', [
    [['Was alles naar wens?', 'Was everything to your liking?', 'همه‌چیز باب میلتون بود؟'], [
      ['Ja, het was heerlijk.', 'Yes, it was delicious.', 'بله، خیلی خوشمزه بود.'],
      ['De soep was wat koud.', 'The soup was a bit cold.', 'سوپ کمی سرد بود.'],
      ['We moesten lang wachten.', 'We had to wait a long time.', 'خیلی منتظر موندیم.'],
    ], { en: 'Before an adjective, wat can mean “a little”. Wat koud softens a complaint.', fa: 'قبل از صفت، wat می‌تواند به معنی «کمی» باشد. با wat koud گلایه‌ات ملایم‌تر می‌شود.' }],
    [{ after: [
      ['Fijn om te horen! Wilt u samen betalen?', 'Glad to hear it! Would you like to pay together?', 'خوشحالم! با هم حساب می‌کنید؟'],
      ['Sorry voor de koude soep. Wilt u samen betalen?', 'Sorry about the cold soup. Would you like to pay together?', 'بابت سوپ سرد عذر می‌خوام. با هم حساب می‌کنید؟'],
      ['Sorry voor het wachten. Wilt u samen betalen?', 'Sorry for the wait. Would you like to pay together?', 'بابت معطلی عذر می‌خوام. با هم حساب می‌کنید؟'],
    ] }, [
      'card-3',
      ['Ja, ik betaal voor ons allebei.', 'Yes, I’ll pay for both of us.', 'بله، من برای هر دومون پرداخت می‌کنم.'],
      ['Ik betaal alleen de drankjes.', 'I’ll pay for just the drinks.', 'من فقط پول نوشیدنی‌ها رو می‌دم.'],
    ], { en: 'Samen is together. Apart means separately. For two people, allebei means both.', fa: 'با هم می‌شود samen و جداگانه می‌شود apart. برای «هر دو» بگو allebei.' }],
    ['card-5', [
      'card-6',
      ['Nee, de bon hoeft niet.', 'No, I don’t need the receipt.', 'نه، رسید لازم نیست.'],
      ['Kunt u hem mailen?', 'Could you email it?', 'می‌شه ایمیلش کنید؟'],
    ], { en: 'You’ll hear both de bon and het bonnetje for a receipt. The ending -tje makes it a het word.', fa: 'برای رسید هم de bon می‌شنوی هم het bonnetje. پسوند tje حرف تعریف را به het تغییر می‌دهد.' }],
  ], { after: [
    ['Hier is uw bonnetje.', 'Here’s your receipt.', 'این هم رسیدتون.'],
    ['Prima, fijne middag nog!', 'All right, enjoy your afternoon!', 'خیلی خوب، بعدازظهر خوبی داشته باشید!'],
    ['Natuurlijk, wat is uw mailadres?', 'Of course, what’s your email address?', 'حتماً، آدرس ایمیلتون چیه؟'],
  ] }),
  scene('A1', 'market', 'Pick out flowers', 'انتخاب گل', [
    [['Voor wie zijn de bloemen?', 'Who are the flowers for?', 'گل‌ها برای کیه؟'], [
      ['Voor mijn moeder.', 'For my mother.', 'برای مادرم.'],
      ['Voor mijn buurvrouw.', 'For my neighbour (a woman).', 'برای خانم همسایه‌ام.'],
      ['Ik koop ze voor mezelf.', 'I’m buying them for myself.', 'برای خودم می‌خرمشون.'],
    ], { en: 'Echo voor from the question. In Ik koop ze, ze stands for the flowers.', fa: 'از همان voor سؤال استفاده کن. در Ik koop ze ضمیر ze به گل‌ها اشاره دارد.' }],
    [['Welke bloemen vindt u mooi?', 'Which flowers do you like?', 'از چه گلی خوشتون میاد؟'], [
      'flower-2',
      ['Ik hou van rozen.', 'I love roses.', 'عاشق گل رزم.'],
      ['Ik wil graag zonnebloemen.', 'I’d like sunflowers.', 'گل آفتابگردان می‌خوام.'],
    ], { en: 'Put the flowers between vind and mooi. Zonnebloem literally combines sun and flower.', fa: 'اسم گل را بین vind و mooi بگذار. واژهٔ zonnebloem از خورشید و گل ساخته شده.' }],
    [['Zal ik ze inpakken?', 'Shall I wrap them?', 'بسته‌بندی‌شون کنم؟'], [
      ['Ja, met een lintje, graag.', 'Yes, with a ribbon, please.', 'بله، با روبان، لطفاً.'],
      ['Graag in bruin papier.', 'In brown paper, please.', 'لطفاً در کاغذ قهوه‌ای.'],
      ['Nee, dat hoeft niet.', 'No, that’s not necessary.', 'نه، نیازی نیست.'],
    ], { en: 'Zal ik …? offers help. Dat hoeft niet is a gentle way to say there’s no need.', fa: 'با Zal ik پیشنهاد کمک می‌دهند. برای رد مؤدبانه بگو Dat hoeft niet یعنی لازم نیست.' }],
  ], ['Alstublieft, veel plezier ermee!', 'Here you go, enjoy them!', 'بفرمایید، امیدوارم ازشون لذت ببرید!']),
  scene('A1', 'station', 'Find your lost bag', 'پیدا کردن کیف گمشده', [
    ['basket-1', [
      'bag-1',
      ['Ik heb mijn tas in de trein laten liggen.', 'I left my bag on the train.', 'کیفم رو توی قطار جا گذاشتم.'],
      ['Ik ben mijn tas op het perron vergeten.', 'I forgot my bag on the platform.', 'کیفم رو روی سکو جا گذاشتم.'],
    ], { en: 'For something missing, put it between ben and kwijt: Ik ben mijn sleutel kwijt.', fa: 'چیز گمشده را بین ben و kwijt قرار بده. برای کلید بگو Ik ben mijn sleutel kwijt.' }],
    ['bag-2', [
      'bag-3',
      ['Het is een rode rugzak.', 'It’s a red backpack.', 'یک کوله‌پشتی قرمزه.'],
      ['Het is een blauwe sporttas.', 'It’s a blue sports bag.', 'یک کیف ورزشی آبیه.'],
    ], { en: 'Hoe ziet hij eruit? asks what it looks like. Give the colour before the type of bag.', fa: 'با Hoe ziet hij eruit? ظاهر کیف را می‌پرسند. اول رنگ و بعد نوع کیف را بگو.' }],
    ['bag-4', [
      'bag-5',
      ['Mijn laptop en een boek.', 'My laptop and a book.', 'لپ‌تاپم و یک کتاب.'],
      ['Alleen wat kleren.', 'Just some clothes.', 'فقط کمی لباس.'],
    ], { en: 'Erin means “in it”. Name two things in your own bag without looking.', fa: 'کلمهٔ erin یعنی «داخل آن». بدون نگاه کردن دو چیز داخل کیف خودت را نام ببر.' }],
  ], 'bag-6'),
  scene('A2', 'cafe', 'Choose your lunch', 'انتخاب ناهار', [
    ['restaurant-2', [
      ['Als het kan, zitten we graag buiten.', 'If possible, we’d like to sit outside.', 'اگر ممکنه، دوست داریم بیرون بشینیم.'],
      ['We zitten liever bij het raam.', 'We’d rather sit by the window.', 'ترجیح می‌دیم کنار پنجره بشینیم.'],
      ['Is er binnen nog een tafeltje vrij?', 'Is there still a table free inside?', 'هنوز داخل میز خالی دارید؟'],
    ], { en: 'Als het kan softens a request. After that opening, put the verb before we: zitten we.', fa: 'با Als het kan درخواست ملایم‌تر می‌شود. بعدش فعل را قبل از we بگذار: zitten we.' }],
    ['restaurant-4', [
      'restaurant-5',
      ['Kan ik de soep ook zonder room krijgen?', 'Can I get the soup without cream?', 'می‌تونم سوپ رو بدون خامه بگیرم؟'],
      ['Krijgen we er brood bij?', 'Do we get bread with it?', 'همراهش نان هم می‌دن؟'],
    ], { en: 'Zit er … in? asks about ingredients. Krijgen we er … bij? asks what comes on the side.', fa: 'با Zit er … in? دربارهٔ مواد غذا و با Krijgen we er … bij? دربارهٔ مخلفات بپرس.' }],
    [{ after: [
      ['Nee, hij is vegetarisch. Wat mag het zijn?', 'No, it’s vegetarian. What will you have?', 'نه، گیاهیه. چی میل دارید؟'],
      ['Ja, we kunnen de room weglaten. Wat mag het zijn?', 'Yes, we can leave out the cream. What will you have?', 'بله، می‌تونیم خامه نریزیم. چی میل دارید؟'],
      ['Ja, er zit brood bij. Wat mag het zijn?', 'Yes, it comes with bread. What will you have?', 'بله، همراهش نان هست. چی میل دارید؟'],
    ] }, [
      ['Dan neem ik de soep.', 'Then I’ll have the soup.', 'پس من سوپ می‌خورم.'],
      ['Ik ga toch voor de salade.', 'I’ll go for the salad after all.', 'نظرم عوض شد، سالاد می‌گیرم.'],
      ['Ik wil graag nog even nadenken.', 'I’d like a little more time to think.', 'می‌خوام کمی بیشتر فکر کنم.'],
    ], { en: 'With dan, the verb comes before ik. Toch signals a change of mind.', fa: 'بعد از dan فعل قبل از ik می‌آید. با toch نشان می‌دهی نظرت عوض شده.' }],
  ], { after: [
    ['Prima, de soep komt eraan.', 'Great, the soup is on its way.', 'بسیار خوب، سوپ رو الان میارم.'],
    ['Een salade, komt eraan!', 'One salad, coming right up!', 'یک سالاد، الان میارم!'],
    ['Natuurlijk, ik kom zo terug.', 'Of course, I’ll be back shortly.', 'حتماً، کمی دیگه برمی‌گردم.'],
  ] }),
  scene('A2', 'market', 'Shop for fruit', 'خرید میوه', [
    [['Waar bent u naar op zoek?', 'What are you looking for?', 'دنبال چی می‌گردید؟'], [
      ['Ik zoek appels voor een taart.', 'I’m looking for apples for a pie.', 'برای پای دنبال سیب می‌گردم.'],
      'market-3',
      ['Heeft u appels uit de buurt?', 'Do you have locally grown apples?', 'سیب محلی دارید؟'],
    ], { en: 'Op zoek zijn needs naar. The verb zoeken takes the thing directly: Ik zoek appels.', fa: 'با op zoek zijn از naar استفاده کن ولی بعد از فعل zoeken مستقیم اسم کالا را بگو: Ik zoek appels.' }],
    [{ after: [
      ['Deze blijven stevig in de oven. Hoeveel wilt u er?', 'These stay firm in the oven. How many would you like?', 'این‌ها توی فر سفت می‌مونن. چند تا می‌خواهید؟'],
      ['Deze zijn het zoetst. Hoeveel wilt u er?', 'These are the sweetest. How many would you like?', 'این‌ها از همه شیرین‌ترن. چند تا می‌خواهید؟'],
      ['Ja, deze komen uit de buurt. Hoeveel wilt u er?', 'Yes, these are local. How many would you like?', 'بله، این‌ها محلی هستن. چند تا می‌خواهید؟'],
    ] }, [
      ['Doe er maar vier in een zak.', 'Just put four of them in a bag.', 'چهار تا از اون‌ها رو توی کیسه بذارید.'],
      ['Ik wil er graag een stuk of zes.', 'I’d like about six of them.', 'حدود شش تا از اون‌ها می‌خوام.'],
      ['Ik denk dat een kilo genoeg is.', 'I think a kilo is enough.', 'فکر می‌کنم یک کیلو کافیه.'],
    ], { en: 'When counting, er replaces the apples. Een stuk of zes means roughly six, not exactly six.', fa: 'هنگام شمردن er جای سیب‌ها می‌نشیند. عبارت een stuk of zes یعنی حدود شش، نه دقیقاً شش.' }],
    ['market-2', [
      'market-1',
      ['Zou ik die peren mogen proeven?', 'Could I try those pears?', 'می‌شه اون گلابی‌ها رو امتحان کنم؟'],
      ['Daar wil ik het graag bij laten.', 'That’s all I’d like, thanks.', 'همین‌ها کافیه، ممنون.'],
    ], { en: 'Zou ik … mogen? is a polite request. Put the action at the very end: proeven.', fa: 'با Zou ik … mogen? مؤدبانه درخواست کن. فعل اصلی مثل proeven را آخر بگذار.' }],
  ], { after: [
    ['De tomaten doe ik er apart bij.', 'I’ll put the tomatoes in separately.', 'گوجه‌ها رو جدا می‌ذارم.'],
    ['Natuurlijk, hier is een stukje peer.', 'Of course, here’s a slice of pear.', 'حتماً، این هم یک برش گلابی.'],
    ['Prima, dan is dat alles.', 'All right, that’s everything then.', 'بسیار خوب، پس همین‌هاست.'],
  ] }),
  scene('A2', 'station', 'Reroute your trip', 'تغییر مسیر سفر', [
    [['Uw trein naar Rotterdam rijdt niet.', 'Your train to Rotterdam isn’t running.', 'قطارتون به روتردام حرکت نمی‌کنه.'], [
      ['Hoe kom ik dan in Rotterdam?', 'How do I get to Rotterdam then?', 'پس چطور به روتردام برسم؟'],
      ['Kan ik via Den Haag reizen?', 'Can I travel via The Hague?', 'می‌تونم از طریق لاهه برم؟'],
      ['Is er een rechtstreekse bus?', 'Is there a direct bus?', 'اتوبوس مستقیم هست؟'],
    ], { en: 'Via introduces an intermediate stop. Rechtstreeks means direct, without a change.', fa: 'با via مسیر میانی را بگو. واژهٔ rechtstreeks یعنی مستقیم، بدون تعویض وسیله.' }],
    [{ after: [
      ['U kunt met de trein via Gouda reizen.', 'You can take the train via Gouda.', 'می‌تونید با قطار از طریق خاودا برید.'],
      ['Ja, neem de trein naar Den Haag.', 'Yes, take the train to The Hague.', 'بله، سوار قطار لاهه بشید.'],
      ['Nee, neem de trein via Gouda.', 'No, take the train via Gouda.', 'نه، با قطار از طریق خاودا برید.'],
    ] }, [
      ['Weet u wanneer die trein vertrekt?', 'Do you know when that train leaves?', 'می‌دونید اون قطار کی حرکت می‌کنه؟'],
      ['Weet u van welk spoor hij vertrekt?', 'Do you know which track it leaves from?', 'می‌دونید از کدوم خط حرکت می‌کنه؟'],
      ['Moet ik onderweg overstappen?', 'Do I need to change trains on the way?', 'در مسیر باید قطار عوض کنم؟'],
    ], { en: 'Compare Wanneer vertrekt die trein? with Weet u wanneer die trein vertrekt? The indirect question ends in the verb.', fa: 'مقایسه کن: Wanneer vertrekt die trein? و Weet u wanneer die trein vertrekt? در سؤال غیرمستقیم فعل آخر می‌آید.' }],
    [{ after: [
      ['Over een kwartier. Nog andere vragen?', 'In fifteen minutes. Any other questions?', 'یک ربع دیگه. سؤال دیگه‌ای دارید؟'],
      ['Van spoor zes. Nog andere vragen?', 'From track six. Any other questions?', 'از خط شش. سؤال دیگه‌ای دارید؟'],
      ['Ja, één keer. Nog andere vragen?', 'Yes, once. Any other questions?', 'بله، یک بار. سؤال دیگه‌ای دارید؟'],
    ] }, [
      ['Blijft mijn kaartje geldig?', 'Will my ticket still be valid?', 'بلیتم هنوز معتبره؟'],
      ['Waar vind ik de vertrektijden?', 'Where can I find the departure times?', 'ساعت حرکت قطارها رو کجا پیدا کنم؟'],
      ['Nee, bedankt voor uw hulp.', 'No, thanks for your help.', 'نه، ممنون از کمکتون.'],
    ], { en: 'Geldig means valid. Blijft … geldig? asks if something will still be valid after a change.', fa: 'واژهٔ geldig یعنی معتبر. با Blijft … geldig? می‌پرسی آیا بعد از تغییر هنوز اعتبار دارد.' }],
  ], { after: [
    ['Ja, uw kaartje blijft geldig.', 'Yes, your ticket will still be valid.', 'بله، بلیتتون همچنان معتبره.'],
    ['Op het grote bord in de hal.', 'On the big board in the hall.', 'روی تابلوی بزرگ توی سالن.'],
    ['Dank u. Goede reis!', 'Thank you. Have a good trip!', 'ممنون. سفر خوبی داشته باشید!'],
  ] }),
  scene('A0', 'cafe', 'Take a drink to go', 'گرفتن نوشیدنی بیرون‌بر', [
    [['Drinkt u het hier op of neemt u het mee?', 'Will you drink it here or take it away?', 'اینجا می‌نوشید یا بیرون‌بر می‌برید؟'], [
      ['Ik neem het mee, graag.', 'I’ll take it away, please.', 'لطفاً بیرون‌بر می‌برم.'],
      ['Ik drink het hier op.', 'I’ll drink it here.', 'اینجا می‌نوشمش.'],
      ['Mag ik even buiten zitten?', 'May I sit outside for a moment?', 'می‌تونم کمی بیرون بشینم؟'],
    ], { en: 'Meenemen means to take along. Het stands for the drink.', fa: 'Meenemen یعنی با خود بردن. Het اینجا به نوشیدنی اشاره می‌کند.' }],
    [['Welke maat wilt u?', 'What size would you like?', 'چه اندازه‌ای می‌خواهید؟'], [
      ['Een kleine koffie, graag.', 'A small coffee, please.', 'یک قهوهٔ کوچک، لطفاً.'],
      ['Een grote thee, graag.', 'A large tea, please.', 'یک چای بزرگ، لطفاً.'],
      ['De middelste maat, alstublieft.', 'The medium size, please.', 'اندازهٔ متوسط، لطفاً.'],
    ], { en: 'Klein means small and groot means large. Put the size before the drink.', fa: 'Klein یعنی کوچک و groot یعنی بزرگ. اندازه را پیش از نوشیدنی بگو.' }],
    [['Wilt u er iets lekkers bij?', 'Would you like something tasty with it?', 'چیز خوشمزه‌ای هم همراهش می‌خواهید؟'], [
      ['Een koekje erbij, graag.', 'A cookie with it, please.', 'لطفاً یک کلوچه هم کنارش.'],
      ['Nee, alleen de koffie.', 'No, just the coffee.', 'نه، فقط قهوه.'],
      ['Ja, een stuk taart.', 'Yes, a slice of cake.', 'بله، یک تکه کیک.'],
    ], { en: 'Erbij means “with it”. Alleen means “only”.', fa: 'Erbij یعنی «همراهش» و alleen یعنی «فقط».' }],
  ], ['Dat is samen vijf euro.', 'That comes to five euros.', 'روی هم می‌شود پنج یورو.'], 'takeaway'),
  scene('A0', 'market', 'Choose some apples', 'انتخاب چند سیب', [
    [['Welke appels wilt u?', 'Which apples would you like?', 'کدام سیب‌ها را می‌خواهید؟'], [
      ['De rode appels, graag.', 'The red apples, please.', 'لطفاً سیب‌های قرمز.'],
      ['Die groene appels, alstublieft.', 'Those green apples, please.', 'لطفاً آن سیب‌های سبز.'],
      ['Heeft u ook gele appels?', 'Do you also have yellow apples?', 'سیب زرد هم دارید؟'],
    ], { en: 'Color words come before the noun: rode appels, groene appels.', fa: 'رنگ پیش از اسم می‌آید: rode appels و groene appels.' }],
    [['Hoeveel wilt u er?', 'How many would you like?', 'چند تا می‌خواهید؟'], [
      ['Ik wil er graag twee.', 'I’d like two, please.', 'لطفاً دو تا می‌خوام.'],
      ['Doe er maar vier in een zak.', 'Put four in a bag, please.', 'چهار تا توی کیسه بذارید، لطفاً.'],
      ['Een kilo is genoeg.', 'One kilo is enough.', 'یک کیلو کافیه.'],
    ], { en: 'Er replaces the apples when you say how many: Ik wil er twee.', fa: 'برای شمارش، er جای سیب‌ها می‌آید: Ik wil er twee.' }],
    [['Wilt u er een tasje bij?', 'Would you like a little bag with them?', 'کیسهٔ کوچکی هم می‌خواهید؟'], [
      ['Ja, graag een tas.', 'Yes, a bag, please.', 'بله، لطفاً یک کیسه.'],
      ['Nee, ik heb mijn eigen tas.', 'No, I have my own bag.', 'نه، کیف خودم رو دارم.'],
      ['Mag ik twee tasjes?', 'May I have two little bags?', 'می‌شه دو کیسهٔ کوچک داشته باشم؟'],
    ], { en: 'Mijn eigen tas means “my own bag”. The ending -je makes tas smaller.', fa: 'Mijn eigen tas یعنی «کیف خودم». پسوند je tas را کوچک می‌کند.' }],
  ], ['Natuurlijk, dat is vier euro.', 'Of course, that’s four euros.', 'حتماً، می‌شود چهار یورو.'], 'apples'),
  scene('A0', 'station', 'Ask about your train', 'پرسیدن دربارهٔ قطار', [
    [['Waar gaat de trein naar Leiden?', 'Where does the train to Leiden leave from?', 'قطار لایدن از کجا حرکت می‌کند؟'], [
      ['Van welk spoor vertrekt hij?', 'Which platform does it leave from?', 'از کدام خط حرکت می‌کند؟'],
      ['Hoe laat vertrekt de trein?', 'What time does the train leave?', 'قطار چه ساعتی حرکت می‌کند؟'],
      ['Waar kan ik een kaartje kopen?', 'Where can I buy a ticket?', 'از کجا می‌تونم بلیت بخرم؟'],
    ], { en: 'Vertrekken means to depart. Spoor is the platform or track number.', fa: 'Vertrekken یعنی حرکت کردن. Spoor شمارهٔ خط قطار است.' }],
    [['Hij vertrekt van spoor vier.', 'It leaves from platform four.', 'از خط چهار حرکت می‌کند.'], [
      ['Dank u wel.', 'Thank you.', 'خیلی ممنون.'],
      ['Is dat hier dichtbij?', 'Is that nearby?', 'همین نزدیکی است؟'],
      ['Moet ik naar boven?', 'Do I need to go upstairs?', 'باید برم بالا؟'],
    ], { en: 'Hij refers to de trein. Naar boven means upstairs.', fa: 'Hij به de trein اشاره می‌کند. Naar boven یعنی به طبقهٔ بالا.' }],
    [['U kunt de borden volgen.', 'You can follow the signs.', 'می‌توانید تابلوها را دنبال کنید.'], [
      ['Bedankt voor uw hulp.', 'Thanks for your help.', 'ممنون از کمکتون.'],
      ['Kunt u het nog eens zeggen?', 'Could you say that again?', 'می‌شه دوباره بگید؟'],
      ['Waar is de lift?', 'Where is the lift?', 'آسانسور کجاست؟'],
    ], { en: 'Nog eens means “one more time”. Use it to ask someone to repeat.', fa: 'Nog eens یعنی «یک بار دیگر». برای درخواست تکرار از آن استفاده کن.' }],
  ], ['Graag gedaan. Goede reis!', 'You’re welcome. Have a good trip!', 'خواهش می‌کنم. سفر خوبی داشته باشید!'], 'train-help'),
  scene('A0', 'bakery', 'Order a pastry', 'سفارش شیرینی', [
    [['Wat wilt u graag?', 'What would you like?', 'چی میل دارید؟'], [
      ['Een koekje, graag.', 'A cookie, please.', 'یک کلوچه، لطفاً.'],
      ['Twee broodjes, alstublieft.', 'Two bread rolls, please.', 'لطفاً دو نان کوچک.'],
      ['Een appelflap, graag.', 'An apple turnover, please.', 'یک شیرینی سیبی، لطفاً.'],
    ], { en: 'Use graag at the end of an order to sound polite.', fa: 'برای مؤدبانه سفارش دادن، در پایان جمله graag بگو.' }],
    [['Wilt u het warm laten maken?', 'Would you like it warmed up?', 'می‌خواهید گرمش کنم؟'], [
      ['Ja, doe maar.', 'Yes, go ahead.', 'بله، انجامش بدید.'],
      ['Nee, dank u.', 'No, thank you.', 'نه، ممنون.'],
      ['Alleen het broodje, graag.', 'Just the roll, please.', 'فقط نان کوچیکه رو، لطفاً.'],
    ], { en: 'Het refers to the pastry. Warm maken means to warm something up.', fa: 'Het به شیرینی اشاره می‌کند. Warm maken یعنی چیزی را گرم کردن.' }],
    [['Wilt u er nog iets bij?', 'Would you like anything else with it?', 'چیز دیگه‌ای هم می‌خواهید؟'], [
      ['Nee, dat is alles.', 'No, that’s everything.', 'نه، همین‌هاست.'],
      ['Ja, nog een broodje.', 'Yes, one more roll.', 'بله، یک نان کوچیک دیگه.'],
      ['Heeft u ook koffie?', 'Do you also have coffee?', 'قهوه هم دارید؟'],
    ], { en: 'Nog een means “one more”. Dat is alles is a handy way to finish an order.', fa: 'Nog een یعنی «یکی دیگه». برای تمام کردن سفارش بگو Dat is alles.' }],
  ], ['Dat is drie euro, alstublieft.', 'That’s three euros, please.', 'لطفاً سه یورو می‌شود.']),
  scene('A0', 'bookshop', 'Find a book', 'پیدا کردن کتاب', [
    [['Kan ik u helpen?', 'Can I help you?', 'می‌تونم کمکتون کنم؟'], [
      ['Ik zoek een boek over Utrecht.', 'I’m looking for a book about Utrecht.', 'دنبال کتابی دربارهٔ اوترخت می‌گردم.'],
      ['Waar staan de kinderboeken?', 'Where are the children’s books?', 'کتاب‌های کودک کجا هستند؟'],
      ['Ik kijk alleen even rond.', 'I’m just looking around.', 'فقط دارم نگاه می‌کنم.'],
    ], { en: 'Zoeken means “to look for”. Even rondkijken means to browse for a little while.', fa: 'Zoeken یعنی «دنبال چیزی گشتن». Even rondkijken یعنی کمی نگاه کردن.' }],
    [['Is het boek voor u?', 'Is the book for you?', 'کتاب برای خودتونه؟'], [
      ['Ja, voor mezelf.', 'Yes, for myself.', 'بله، برای خودم.'],
      ['Nee, voor mijn dochter.', 'No, for my daughter.', 'نه، برای دخترم.'],
      ['Het is een cadeautje.', 'It’s a little present.', 'برای هدیه است.'],
    ], { en: 'Mezelf means myself. Voor mijn dochter means for my daughter.', fa: 'Mezelf یعنی «خودم» و voor mijn dochter یعنی «برای دخترم».' }],
    [['Deze boeken staan achterin.', 'These books are at the back.', 'این کتاب‌ها عقب هستند.'], [
      ['Dank u wel, ik ga kijken.', 'Thank you, I’ll have a look.', 'ممنون، می‌رم نگاه کنم.'],
      ['Kunt u er één aanwijzen?', 'Could you point one out?', 'می‌شه یکی رو نشون بدید؟'],
      ['Is er ook een kaart van de stad?', 'Is there also a map of the city?', 'نقشهٔ شهر هم دارید؟'],
    ], { en: 'Achterin means at the back. Eén has emphasis: one of them.', fa: 'Achterin یعنی «عقب». Eén با تکیه یعنی «یکی» از آن‌ها.' }],
  ], ['Veel plezier met lezen!', 'Enjoy reading!', 'از کتاب‌خوانی لذت ببرید!']),
  scene('A0', 'pharmacy', 'Buy some plasters', 'خرید چسب زخم', [
    [['Kan ik u ergens mee helpen?', 'Can I help you with something?', 'می‌تونم کمکتون کنم؟'], [
      ['Ik zoek pleisters.', 'I’m looking for plasters.', 'دنبال چسب زخم می‌گردم.'],
      ['Heeft u iets tegen hoofdpijn?', 'Do you have something for a headache?', 'چیزی برای سردرد دارید؟'],
      ['Waar is de zalf?', 'Where is the ointment?', 'پماد کجاست؟'],
    ], { en: 'Tegen means “for” when talking about a symptom: iets tegen hoofdpijn.', fa: 'برای بیان چیزی که به رفع نشانه‌ای کمک می‌کند، از tegen استفاده کن.' }],
    [['Welke maat zoekt u?', 'What size are you looking for?', 'چه اندازه‌ای می‌خواهید؟'], [
      ['Een kleine verpakking.', 'A small pack.', 'یک بستهٔ کوچک.'],
      ['De grote pleisters, graag.', 'The large plasters, please.', 'لطفاً چسب‌های زخم بزرگ.'],
      ['Het maakt niet uit.', 'It doesn’t matter.', 'فرقی نمی‌کنه.'],
    ], { en: 'Verpakking is a package. Het maakt niet uit means it makes no difference.', fa: 'Verpakking یعنی بسته‌بندی. Het maakt niet uit یعنی فرقی نمی‌کند.' }],
    [['Wilt u er nog iets bij?', 'Would you like anything else with it?', 'چیز دیگه‌ای هم می‌خواهید؟'], [
      ['Nee, dat is alles.', 'No, that’s everything.', 'نه، همین‌هاست.'],
      ['Ja, een flesje water.', 'Yes, a small bottle of water.', 'بله، یک بطری کوچک آب.'],
      ['Heeft u ook tissues?', 'Do you also have tissues?', 'دستمال کاغذی هم دارید؟'],
    ], { en: 'Flesje is a small bottle. The ending -je often makes a word smaller.', fa: 'Flesje یعنی بطری کوچک. پسوند je اغلب اسم را کوچک می‌کند.' }],
  ], ['Dat is vijf euro. Beterschap!', 'That’s five euros. Get well soon!', 'می‌شود پنج یورو. زود خوب بشید!']),
  scene('A1', 'cafe', 'Reserve a table', 'رزرو میز', [
    [['Heeft u vanavond nog een tafel vrij?', 'Do you still have a table available tonight?', 'امشب هنوز میز خالی دارید؟'], [
      ['Voor twee personen, om zeven uur.', 'For two people, at seven o’clock.', 'برای دو نفر، ساعت هفت.'],
      ['Liever iets later, rond half acht.', 'A little later, around half past seven.', 'کمی دیرتر، حدود هفت‌ونیم.'],
      ['Is er ook plek buiten?', 'Is there also room outside?', 'بیرون هم جا دارید؟'],
    ], { en: 'Rond means around. Dutch half acht is 7:30, halfway to eight.', fa: 'Rond یعنی «حدود». در هلندی half acht یعنی هفت‌ونیم.' }],
    [['Wilt u bij het raam zitten?', 'Would you like to sit by the window?', 'می‌خواهید کنار پنجره بنشینید؟'], [
      ['Ja, als dat mogelijk is.', 'Yes, if that’s possible.', 'بله، اگر ممکنه.'],
      ['We zitten liever buiten.', 'We’d rather sit outside.', 'ترجیح می‌دیم بیرون بشینیم.'],
      ['Een rustige tafel graag.', 'A quiet table, please.', 'لطفاً یک میز آرام.'],
    ], { en: 'Liever means “rather”. Als dat mogelijk is makes a request softer.', fa: 'Liever یعنی «ترجیحاً». با als dat mogelijk is درخواستت ملایم‌تر می‌شود.' }],
    [['Ik noteer de reservering.', 'I’ll write down the reservation.', 'رزرو رو یادداشت می‌کنم.'], [
      ['Op naam van Rahimi.', 'Under the name Rahimi.', 'به نام رحیمی.'],
      ['Dank u, tot vanavond.', 'Thank you, see you tonight.', 'ممنون، تا امشب.'],
      ['Kunt u het bevestigen per mail?', 'Could you confirm it by email?', 'می‌شه با ایمیل تأییدش کنید؟'],
    ], { en: 'Op naam van means under the name of. Tot vanavond means see you tonight.', fa: 'Op naam van یعنی «به نامِ». Tot vanavond یعنی «تا امشب».' }],
  ], ['Prima, tot vanavond!', 'Great, see you tonight!', 'عالیه، تا امشب!'], 'reserve'),
  scene('A1', 'market', 'Choose a cheese', 'انتخاب پنیر', [
    [['Welke kaas is wat pittiger?', 'Which cheese is a little sharper?', 'کدام پنیر کمی تندتر است؟'], [
      ['Deze geitenkaas, denk ik.', 'This goat cheese, I think.', 'فکر کنم این پنیر بز.'],
      ['Ik houd meer van milde kaas.', 'I prefer mild cheese.', 'پنیر ملایم رو بیشتر دوست دارم.'],
      ['Mag ik een stukje proeven?', 'May I taste a small piece?', 'می‌شه یک تکه کوچیک بچشم؟'],
    ], { en: 'Wat pittiger means a little sharper. Een stukje is a small piece.', fa: 'Wat pittiger یعنی کمی تندتر. Een stukje یعنی یک تکهٔ کوچک.' }],
    [['Wilt u de kaas gesneden hebben?', 'Would you like the cheese sliced?', 'می‌خواهید پنیر رو برش بزنم؟'], [
      ['Ja, in dunne plakjes.', 'Yes, in thin slices.', 'بله، ورقه‌های نازک.'],
      ['Nee, liever een heel stuk.', 'No, I’d rather have one whole piece.', 'نه، ترجیح می‌دم یک تکهٔ کامل باشه.'],
      ['Een paar dikke plakken graag.', 'A few thick slices, please.', 'لطفاً چند برش ضخیم.'],
    ], { en: 'Gesneden means sliced. Dunne and dikke describe thin and thick slices.', fa: 'Gesneden یعنی برش‌خورده. Dunne یعنی نازک و dikke یعنی ضخیم.' }],
    [['Hoeveel zal ik afwegen?', 'How much shall I weigh out?', 'چقدر براتون وزن کنم؟'], [
      ['Twee ons, alstublieft.', 'Two hundred grams, please.', 'لطفاً دویست گرم.'],
      ['Een half pond is genoeg.', 'Half a pound is enough.', 'نیم پوند کافیه.'],
      ['Doe maar een klein stukje.', 'Just a small piece, please.', 'لطفاً یک تکهٔ کوچک.'],
    ], { en: 'Ongeveer means approximately. Doe maar is a relaxed way to say “that’ll do”.', fa: 'Ongeveer یعنی «تقریباً». Doe maar راهی خودمانی برای گفتن «همین خوبه» است.' }],
  ], ['Alstublieft, vers van de markt.', 'Here you are, fresh from the market.', 'بفرمایید، تازه از بازار.'], 'cheese'),
  scene('A1', 'station', 'Change your ticket', 'عوض کردن بلیت', [
    [['Ik heb per ongeluk het verkeerde kaartje gekocht.', 'I accidentally bought the wrong ticket.', 'اشتباهی بلیت نادرست خریدم.'], [
      ['Kan ik het nog omwisselen?', 'Can I still exchange it?', 'هنوز می‌تونم عوضش کنم؟'],
      ['Ik wilde eigenlijk naar Delft.', 'I actually wanted to go to Delft.', 'در واقع می‌خواستم به دلفت برم.'],
      ['Is het verschil terug te krijgen?', 'Can I get the difference refunded?', 'می‌شه مابه‌التفاوت رو پس بگیرم؟'],
    ], { en: 'Per ongeluk means accidentally. Eigenlijk means actually or really.', fa: 'Per ongeluk یعنی «اشتباهی». Eigenlijk یعنی «در واقع».' }],
    [['Waar wilt u precies naartoe?', 'Where exactly would you like to go?', 'دقیقاً کجا می‌خواهید بروید؟'], [
      ['Ik wil naar Delft.', 'I want to go to Delft.', 'می‌خوام به دلفت برم.'],
      ['Naar Leiden, niet naar Den Haag.', 'To Leiden, not The Hague.', 'به لایدن، نه لاهه.'],
      ['Ik moet naar het centrum.', 'I need to go to the city centre.', 'باید به مرکز شهر برم.'],
    ], { en: 'Precies means exactly. Via names a stop along the way.', fa: 'Precies یعنی «دقیقاً». Via ایستگاه میانی مسیر را معرفی می‌کند.' }],
    [['Ik kijk even wat mogelijk is.', 'I’ll check what’s possible.', 'بررسی می‌کنم چه کاری می‌شه کرد.'], [
      ['Bedankt, ik wacht hier.', 'Thanks, I’ll wait here.', 'ممنون، همین‌جا منتظر می‌مونم.'],
      ['Kan ik het verschil bijbetalen?', 'Can I pay the difference?', 'می‌تونم مابه‌التفاوت رو پرداخت کنم؟'],
      ['Moet ik een nieuw kaartje kopen?', 'Do I need to buy a new ticket?', 'باید بلیت تازه بخرم؟'],
    ], { en: 'Bijbetalen means to pay an additional amount. Nieuw means new.', fa: 'Bijbetalen یعنی مبلغ اضافه پرداخت کردن. Nieuw یعنی جدید.' }],
  ], ['Ja, ik help u meteen verder.', 'Yes, I’ll help you right away.', 'بله، همین الان کمکتون می‌کنم.'], 'ticket'),
  scene('A1', 'bakery', 'Order a birthday cake', 'سفارش کیک تولد', [
    [['Kan ik bij u een verjaardagstaart bestellen?', 'Can I order a birthday cake from you?', 'می‌تونم از شما کیک تولد سفارش بدم؟'], [
      ['Voor zaterdagmiddag, alstublieft.', 'For Saturday afternoon, please.', 'لطفاً برای بعدازظهر شنبه.'],
      ['Voor ongeveer tien personen.', 'For about ten people.', 'برای حدود ده نفر.'],
      ['Ik wil graag iets met chocolade.', 'I’d like something with chocolate.', 'یک چیزی با شکلات می‌خوام.'],
    ], { en: 'Bestellen means to order. Voor introduces the date, time or number of people.', fa: 'Bestellen یعنی سفارش دادن. Voor زمان یا تعداد نفرات را معرفی می‌کند.' }],
    [['Welke smaak heeft u in gedachten?', 'Which flavour do you have in mind?', 'چه طعمی مدنظرتونه؟'], [
      ['Chocolade met aardbeien.', 'Chocolate with strawberries.', 'شکلات با توت‌فرنگی.'],
      ['Vanille met vers fruit, graag.', 'Vanilla with fresh fruit, please.', 'لطفاً وانیل با میوهٔ تازه.'],
      ['Wat raadt u aan?', 'What do you recommend?', 'چی پیشنهاد می‌کنید؟'],
    ], { en: 'In gedachten means “in mind”. Wat raadt u aan? asks for a recommendation.', fa: 'In gedachten یعنی «در ذهن». با Wat raadt u aan? پیشنهاد بخواه.' }],
    [['Wilt u er een naam op laten zetten?', 'Would you like to have a name written on it?', 'می‌خواهید اسمی روش بنویسیم؟'], [
      ['Ja, zet er Sam op.', 'Yes, put Sam on it.', 'بله، اسم سام رو روش بنویسید.'],
      ['Nee, alleen kaarsjes erop.', 'No, just candles on it.', 'نه، فقط شمع روش باشه.'],
      ['Kunt u er “Gefeliciteerd” op schrijven?', 'Could you write “Congratulations” on it?', 'می‌شه روش «تبریک» بنویسید؟'],
    ], { en: 'Erop means on it. Laten zetten means to have something put or written on it.', fa: 'Erop یعنی «روی آن». Laten zetten یعنی چیزی را روی آن قرار دادن یا نوشتن.' }],
  ], ['Dan staat hij zaterdag voor u klaar.', 'Then it’ll be ready for you on Saturday.', 'پس شنبه براتون آماده است.'], 'birthday-cake'),
  scene('A1', 'bookshop', 'Find a travel guide', 'پیدا کردن راهنمای سفر', [
    [['Ik zoek een reisgids over Friesland.', 'I’m looking for a travel guide about Friesland.', 'دنبال راهنمای سفری دربارهٔ فریسلاند می‌گردم.'], [
      ['Heeft u ook wandelkaarten?', 'Do you also have walking maps?', 'نقشهٔ پیاده‌روی هم دارید؟'],
      ['Ik wil graag iets over de eilanden.', 'I’d like something about the islands.', 'دربارهٔ جزیره‌ها چیزی می‌خوام.'],
      ['Welke gids is het meest actueel?', 'Which guide is the most up to date?', 'کدام راهنما از همه به‌روزتره؟'],
    ], { en: 'Reisgids means travel guide. Actueel means current or up to date.', fa: 'Reisgids یعنی راهنمای سفر. Actueel یعنی به‌روز.' }],
    [['Gaat u met de auto of met de fiets?', 'Are you going by car or by bicycle?', 'با ماشین می‌رید یا دوچرخه؟'], [
      ['We gaan met de auto.', 'We’re going by car.', 'با ماشین می‌ریم.'],
      ['Ik neem mijn fiets mee.', 'I’m taking my bicycle with me.', 'دوچرخه‌ام رو با خودم می‌برم.'],
      ['We reizen met het openbaar vervoer.', 'We’re travelling by public transport.', 'با وسایل حمل‌ونقل عمومی سفر می‌کنیم.'],
    ], { en: 'Met de auto and met de fiets both use met for “by”.', fa: 'در met de auto و met de fiets، واژهٔ met برای «با» به‌کار می‌رود.' }],
    [['Deze gids heeft ook een handige routekaart.', 'This guide also has a useful route map.', 'این راهنما نقشهٔ مسیر کاربردی‌ای هم داره.'], [
      ['Dat is precies wat ik zoek.', 'That’s exactly what I’m looking for.', 'دقیقاً دنبال همین می‌گردم.'],
      ['Is de kaart ook los verkrijgbaar?', 'Can I also buy the map separately?', 'نقشه را جداگانه هم می‌فروشید؟'],
      ['Ik neem hem mee, bedankt.', 'I’ll take it, thanks.', 'همین رو می‌برم، ممنون.'],
    ], { en: 'Los verkrijgbaar means available separately. Hem refers to the guide.', fa: 'Los verkrijgbaar یعنی «جداگانه قابل خرید». Hem به راهنما اشاره می‌کند.' }],
  ], ['Veel plezier met uw reis!', 'Enjoy your trip!', 'از سفرتون لذت ببرید!']),
  scene('A1', 'pharmacy', 'Ask about a cold', 'پرسیدن دربارهٔ سرماخوردگی', [
    [['Wat zijn uw klachten?', 'What symptoms do you have?', 'چه علائمی دارید؟'], [
      ['Ik ben verkouden en moet hoesten.', 'I have a cold and need to cough.', 'سرما خوردم و سرفه می‌کنم.'],
      ['Ik heb keelpijn sinds gisteren.', 'I’ve had a sore throat since yesterday.', 'از دیروز گلودرد دارم.'],
      ['Ik voel me niet lekker.', 'I don’t feel well.', 'حالم خوب نیست.'],
    ], { en: 'Verkouden means having a cold. Sinds gisteren means since yesterday.', fa: 'Verkouden یعنی سرماخورده. Sinds gisteren یعنی از دیروز.' }],
    [['Gebruikt u al medicijnen?', 'Are you already taking any medicine?', 'الان دارویی مصرف می‌کنید؟'], [
      ['Nee, nog niet.', 'No, not yet.', 'نه، هنوز نه.'],
      ['Alleen iets tegen de pijn.', 'Only something for the pain.', 'فقط چیزی برای درد.'],
      ['Ja, maar het helpt niet genoeg.', 'Yes, but it doesn’t help enough.', 'بله، اما به اندازهٔ کافی کمک نمی‌کنه.'],
    ], { en: 'Nog niet means not yet. Genoeg means enough.', fa: 'Nog niet یعنی «هنوز نه». Genoeg یعنی «به‌اندازهٔ کافی».' }],
    [['Ik raad u aan om goed uit te rusten.', 'I recommend that you get plenty of rest.', 'پیشنهاد می‌کنم خوب استراحت کنید.'], [
      ['Hoe vaak moet ik dit innemen?', 'How often should I take this?', 'هر چند وقت یک‌بار باید این رو مصرف کنم؟'],
      ['Kan ik het combineren met thee?', 'Can I combine it with tea?', 'می‌تونم این رو با چای مصرف کنم؟'],
      ['Dank u, ik zal dat doen.', 'Thanks, I’ll do that.', 'ممنون، همین کار رو می‌کنم.'],
    ], { en: 'Ik raad u aan means I recommend. Zal expresses what you will do.', fa: 'Ik raad u aan یعنی «پیشنهاد می‌کنم». Zal بیانگر کاری است که انجام خواهی داد.' }],
  ], ['Beterschap, en neem rustig de tijd.', 'Get well soon, and take it easy.', 'زود خوب بشید و به خودتون استراحت بدید.']),
  scene('A2', 'cafe', 'Choose a vegetarian meal', 'انتخاب غذای گیاهی', [
    [['Welke gerechten zijn vegetarisch?', 'Which dishes are vegetarian?', 'کدام غذاها گیاهی هستند؟'], [
      ['Zit er vleesbouillon in de soep?', 'Does the soup contain meat stock?', 'توی سوپ عصارهٔ گوشت هست؟'],
      ['Heeft u iets zonder vlees?', 'Do you have something without meat?', 'چیزی بدون گوشت دارید؟'],
      ['Heeft u ook een plantaardige optie?', 'Do you also have a plant-based option?', 'گزینهٔ گیاهی هم دارید؟'],
    ], { en: 'Plantaardig means plant-based. Zonder vlees means without meat.', fa: 'Plantaardig یعنی گیاهی. Zonder vlees یعنی بدون گوشت.' }],
    [['De soep is vegetarisch, maar bevat room.', 'The soup is vegetarian, but contains cream.', 'سوپ گیاهیه، اما خامه داره.'], [
      ['Kunt u de room apart serveren?', 'Could you serve the cream separately?', 'می‌شه خامه رو جدا سرو کنید؟'],
      ['Dan kies ik een andere maaltijd.', 'Then I’ll choose another meal.', 'پس یک غذای دیگه انتخاب می‌کنم.'],
      ['Is er een alternatief zonder zuivel?', 'Is there an alternative without dairy?', 'جایگزینی بدون لبنیات دارید؟'],
    ], { en: 'Bevat means contains. Zuivel is dairy; apart means separately.', fa: 'Bevat یعنی «شامل است». Zuivel یعنی لبنیات و apart یعنی جداگانه.' }],
    [['Ik vraag het even na in de keuken.', 'I’ll quickly check with the kitchen.', 'از آشپزخونه می‌پرسم.'], [
      ['Dank u, ik wacht wel even.', 'Thanks, I don’t mind waiting a little.', 'ممنون، کمی صبر می‌کنم.'],
      ['Kunt u ook vragen naar noten?', 'Could you also ask about nuts?', 'می‌شه دربارهٔ آجیل هم بپرسید؟'],
      ['Anders kies ik de salade.', 'Otherwise, I’ll choose the salad.', 'وگرنه سالاد انتخاب می‌کنم.'],
    ], { en: 'Even na vragen means to check briefly. Anders means otherwise.', fa: 'Even navragen یعنی کوتاه بررسی کردن. Anders یعنی «در غیر این صورت».' }],
  ], ['Ik kom zo bij u terug met het antwoord.', 'I’ll be right back with the answer.', 'الان با جواب برمی‌گردم.'], 'vegetarian'),
  scene('A2', 'market', 'Ask about local cheese', 'پرسیدن دربارهٔ پنیر محلی', [
    [['Komt deze kaas uit de buurt?', 'Does this cheese come from nearby?', 'این پنیر محلیه؟'], [
      ['Van welke boerderij komt hij?', 'Which farm does it come from?', 'از کدوم مزرعه میاد؟'],
      ['Is deze kaas lang gerijpt?', 'Has this cheese been aged for a long time?', 'این پنیر مدت زیادی رسیده شده؟'],
      ['Is hij gemaakt van geitenmelk?', 'Is it made from goat’s milk?', 'از شیر بز درست شده؟'],
    ], { en: 'Gerijpt means aged. Gemaakt van means made from.', fa: 'Gerijpt یعنی رسیده‌شده. Gemaakt van یعنی «ساخته‌شده از».' }],
    [['Hij komt van een boerderij net buiten de stad.', 'It comes from a farm just outside the city.', 'از مزرعه‌ای درست بیرون شهر میاد.'], [
      ['Wordt de melk daar ook verwerkt?', 'Is the milk also processed there?', 'شیر همون‌جا فرآوری می‌شه؟'],
      ['Is de kaas rauwmelks?', 'Is the cheese made with raw milk?', 'پنیر با شیر خام درست شده؟'],
      ['Dat klinkt interessant.', 'That sounds interesting.', 'جالب به نظر میاد.'],
    ], { en: 'Verwerken means to process. Klinkt means sounds.', fa: 'Verwerken یعنی فرآوری کردن. Klinkt یعنی «به نظر می‌رسد».' }],
    [['De kaas rijpt hier ongeveer zes maanden.', 'The cheese ages here for about six months.', 'پنیر اینجا حدود شش ماه می‌رسه.'], [
      ['Mag ik een klein stukje proberen?', 'May I try a small piece?', 'می‌شه یک تکهٔ کوچیک امتحان کنم؟'],
      ['Dan neem ik een stuk kaas.', 'Then I’ll take a piece of cheese.', 'پس یک تکه پنیر برمی‌دارم.'],
      ['Heeft u er ook een mildere variant van?', 'Do you also have a milder version?', 'نوع ملایم‌تری ازش دارید؟'],
    ], { en: 'Ongeveer means about. Variant means version or variety.', fa: 'Ongeveer یعنی حدوداً. Variant یعنی نوع یا گونه.' }],
  ], ['Natuurlijk, ik snijd graag een stukje voor u af.', 'Of course, I’ll gladly cut a piece for you.', 'حتماً، با کمال میل تکه‌ای براتون می‌برم.'], 'local-cheese'),
  scene('A2', 'station', 'Handle a cancelled train', 'رسیدگی به لغو قطار', [
    [['De trein naar Amersfoort is uitgevallen.', 'The train to Amersfoort has been cancelled.', 'قطار آمرفورت لغو شده.'], [
      ['Welke alternatieve route raadt u aan?', 'Which alternative route do you recommend?', 'چه مسیر جایگزینی پیشنهاد می‌کنید؟'],
      ['Kan ik via Utrecht Centraal reizen?', 'Can I travel via Utrecht Central?', 'می‌تونم از مسیر ایستگاه مرکزی اوترخت برم؟'],
      ['Waar kan ik de actuele reisinformatie vinden?', 'Where can I find the current travel information?', 'اطلاعات به‌روز سفر رو از کجا پیدا کنم؟'],
    ], { en: 'Uitvallen means to be cancelled. Actueel means current.', fa: 'Uitvallen یعنی لغو شدن. Actueel یعنی به‌روز.' }],
    [['U kunt met de stoptrein naar Zwolle en daar overstappen.', 'You can take the local train to Zwolle and change there.', 'با قطار محلی به زووله برید و اونجا عوض کنید.'], [
      ['Hoeveel tijd heb ik voor de overstap?', 'How much time do I have to change trains?', 'برای عوض کردن قطار چقدر وقت دارم؟'],
      ['Is mijn huidige kaartje daar geldig?', 'Is my current ticket valid for that?', 'بلیت فعلیم برای اون مسیر معتبره؟'],
      ['Vertrekt die trein vanaf hetzelfde perron?', 'Does that train leave from the same platform?', 'اون قطار از همون سکو حرکت می‌کنه؟'],
    ], { en: 'Overstappen means to change trains. Huidig means current.', fa: 'Overstappen یعنی قطار عوض کردن. Huidig یعنی فعلی.' }],
    [['U heeft ongeveer acht minuten om over te stappen.', 'You have about eight minutes to change trains.', 'حدود هشت دقیقه برای تعویض قطار وقت دارید.'], [
      ['Dan red ik de aansluiting waarschijnlijk wel.', 'Then I’ll probably make the connection.', 'پس احتمالاً به قطار بعدی می‌رسم.'],
      ['Kunt u de route op een kaart aanwijzen?', 'Could you point out the route on a map?', 'می‌شه مسیر رو روی نقشه نشون بدید؟'],
      ['Bedankt voor het meedenken.', 'Thanks for thinking it through with me.', 'ممنون که برای پیدا کردن راه کمک کردید.'],
    ], { en: 'Een aansluiting halen means to make a connection. Waarschijnlijk means probably.', fa: 'Een aansluiting halen یعنی به قطار بعدی رسیدن. Waarschijnlijk یعنی احتمالاً.' }],
  ], ['Ik hoop dat u ondanks de vertraging goed aankomt.', 'I hope you arrive safely despite the delay.', 'امیدوارم با وجود تأخیر به‌سلامت برسید.'], 'cancelled'),
  scene('A2', 'bakery', 'Order a custom cake', 'سفارش کیک سفارشی', [
    [['Ik zou graag een taart op maat laten maken.', 'I’d like to have a custom cake made.', 'می‌خوام یک کیک سفارشی درست کنید.'], [
      ['Het is voor een verjaardag met twaalf gasten.', 'It’s for a birthday with twelve guests.', 'برای تولدی با دوازده مهمانه.'],
      ['Kunt u rekening houden met een notenallergie?', 'Could you take a nut allergy into account?', 'می‌شه حساسیت به آجیل رو در نظر بگیرید؟'],
      ['Ik heb een voorbeeld van het ontwerp.', 'I have an example of the design.', 'یک نمونه از طرح دارم.'],
    ], { en: 'Op maat means custom-made. Rekening houden met means to take into account.', fa: 'Op maat یعنی سفارشی. Rekening houden met یعنی در نظر گرفتن.' }],
    [['Wanneer moet de taart klaarstaan?', 'When does the cake need to be ready?', 'کیک چه زمانی باید آماده باشه؟'], [
      ['Zaterdagochtend, het liefst voor elf uur.', 'Saturday morning, preferably before eleven.', 'ترجیحاً صبح شنبه پیش از ساعت یازده.'],
      ['De avond ervoor is ook goed.', 'The evening before is fine too.', 'شب قبلش هم خوبه.'],
      ['Ik haal de taart zaterdag op.', 'I’ll pick up the cake on Saturday.', 'کیک رو شنبه تحویل می‌گیرم.'],
    ], { en: 'Het liefst means preferably. Ophalen means to pick something up.', fa: 'Het liefst یعنی «ترجیحاً». Ophalen یعنی چیزی را تحویل گرفتن.' }],
    [['We kunnen de vulling en decoratie aanpassen.', 'We can customize the filling and decoration.', 'می‌تونیم داخل و تزیینش رو تغییر بدیم.'], [
      ['Dan wil ik citroen en fruit.', 'Then I’d like lemon and fruit.', 'پس لیمو و میوه می‌خوام.'],
      ['Kunt u eerst een prijsopgave sturen?', 'Could you send a quote first?', 'می‌شه اول یک برآورد قیمت بفرستید؟'],
      ['Dat klinkt goed; ik bevestig het morgen.', 'That sounds good; I’ll confirm tomorrow.', 'خوبه؛ فردا تأیید می‌کنم.'],
    ], { en: 'Aanpassen means to customize. Bevestigen means to confirm.', fa: 'Aanpassen یعنی تغییر دادن. Bevestigen یعنی تأیید کردن.' }],
  ], ['Ik stuur u vandaag nog de details per e-mail.', 'I’ll send you the details by email later today.', 'امروز جزئیات رو با ایمیل می‌فرستم.'], 'custom-cake'),
  scene('A2', 'bookshop', 'Return a damaged book', 'پس دادن کتاب آسیب‌دیده', [
    [['Ik heb dit boek gisteren gekocht, maar er ontbreken pagina’s.', 'I bought this book yesterday, but some pages are missing.', 'این کتاب رو دیروز خریدم، اما چند صفحه‌اش نیست.'], [
      ['Kan ik het omruilen voor een nieuw exemplaar?', 'Can I exchange it for a new copy?', 'می‌تونم با یک نسخهٔ سالم عوضش کنم؟'],
      ['Ik zou liever mijn geld terugkrijgen.', 'I’d rather get my money back.', 'ترجیح می‌دم پولم رو پس بگیرم.'],
      ['Heeft u hetzelfde boek nog op voorraad?', 'Do you still have the same book in stock?', 'همین کتاب رو موجود دارید؟'],
    ], { en: 'Omruilen means to exchange. Op voorraad means in stock.', fa: 'Omruilen یعنی تعویض کردن. Op voorraad یعنی موجود در انبار.' }],
    [['Heeft u de bon nog?', 'Do you still have the receipt?', 'رسید رو هنوز دارید؟'], [
      ['Ja, hier is de digitale bon.', 'Yes, here is the digital receipt.', 'بله، این هم رسید دیجیتالی.'],
      ['Ik heb met mijn bankpas betaald.', 'I paid with my bank card.', 'با کارت بانکی پرداخت کردم.'],
      ['Nee, maar u kunt de aankoop misschien terugvinden.', 'No, but perhaps you can look up the purchase.', 'نه، اما شاید بتونید خرید رو پیدا کنید.'],
    ], { en: 'Kassabon means receipt. Terugvinden means to find back or look up.', fa: 'Kassabon یعنی رسید خرید. Terugvinden یعنی دوباره پیدا کردن یا بررسی کردن.' }],
    [['We hebben nog een onbeschadigd exemplaar.', 'We still have an undamaged copy.', 'یک نسخهٔ سالم دیگه داریم.'], [
      ['Dan ruil ik het graag om.', 'Then I’d be happy to exchange it.', 'پس با کمال میل عوضش می‌کنم.'],
      ['Kunt u het bedrag terugstorten?', 'Could you refund the amount?', 'می‌شه مبلغ رو برگردونید؟'],
      ['Krijg ik de bon?', 'Will I get the receipt?', 'رسید هم می‌گیرم؟'],
    ], { en: 'Onbeschadigd means undamaged. Terugstorten means to refund money.', fa: 'Onbeschadigd یعنی آسیب‌ندیده. Terugstorten یعنی پول را بازگرداندن.' }],
  ], ['Natuurlijk, ik maak het meteen voor u in orde.', 'Of course, I’ll sort that out for you right away.', 'حتماً، همین الان براتون انجامش می‌دم.'], 'return-book'),
  scene('A2', 'pharmacy', 'Collect a prescription', 'گرفتن داروی نسخه‌ای', [
    [['Ik kom mijn herhaalrecept ophalen.', 'I’ve come to collect my repeat prescription.', 'برای گرفتن نسخهٔ تکراری اومدم.'], [
      ['Het staat op naam van De Vries.', 'It’s under the name De Vries.', 'به نام دِ فریس ثبت شده.'],
      ['Mijn huisarts heeft het gisteren doorgestuurd.', 'My GP sent it through yesterday.', 'پزشک خانواده‌ام دیروز فرستادش.'],
      ['Kunt u controleren of het al klaarstaat?', 'Could you check whether it’s ready yet?', 'می‌شه بررسی کنید آماده شده یا نه؟'],
    ], { en: 'Herhaalrecept is a repeat prescription. Doorgestuurd means forwarded.', fa: 'Herhaalrecept یعنی نسخهٔ تکراری. Doorgestuurd یعنی ارسال‌شده.' }],
    [['Ik zie het recept, maar de verzekering moet het nog goedkeuren.', 'I can see the prescription, but the insurer still has to approve it.', 'نسخه رو می‌بینم، اما بیمه هنوز باید تأییدش کنه.'], [
      ['Hoe lang duurt dat meestal?', 'How long does that usually take?', 'معمولاً چقدر طول می‌کشه؟'],
      ['Kan ik de kosten eerst zelf betalen?', 'Can I pay the cost myself for now?', 'فعلاً می‌تونم خودم هزینه رو پرداخت کنم؟'],
      ['Kunt u de verzekeraar hierover bellen?', 'Could you call the insurer about this?', 'می‌شه درباره‌اش به بیمه زنگ بزنید؟'],
    ], { en: 'Goedkeuren means to approve. Meestal means usually.', fa: 'Goedkeuren یعنی تأیید کردن. Meestal یعنی معمولاً.' }],
    [['Ik kan het voor u navragen en u daarna bellen.', 'I can check for you and call you afterwards.', 'می‌تونم براتون پیگیری کنم و بعد تماس بگیرم.'], [
      ['Dat zou fijn zijn; ik ben vanmiddag bereikbaar.', 'That would be great; I’m reachable this afternoon.', 'عالی می‌شه؛ بعدازظهر در دسترسم.'],
      ['Ik kom morgen zelf even terug.', 'I’ll come back myself tomorrow.', 'فردا خودم دوباره میام.'],
      ['Kunt u ook een bericht achterlaten?', 'Could you also leave a message?', 'می‌شه پیام هم بذارید؟'],
    ], { en: 'Navragen means to check or inquire. Bereikbaar means reachable.', fa: 'Navragen یعنی پیگیری یا پرس‌وجو کردن. Bereikbaar یعنی در دسترس.' }],
  ], ['Dat doen we. Fijne dag verder.', 'We’ll do that. Have a nice rest of your day.', 'حتماً. روز خوبی داشته باشید.'], 'prescription'),
]

export type Scene = typeof scenes[number]
export const scenePhrases = scenes.flatMap(s => [
  ...s.turns.flatMap(turn => [...turn.prompts, ...turn.replies]), ...s.closing,
])
export const phrases = [...new Set([...coursePhrases, ...scenePhrases])]
