// Selah prayers.
// "scripture" prayers are shown straight from the Bible text (never typed here).
// All other prayers are WRITTEN prayers to help people pray. They are labelled as such in the app,
// and each lists Bible verses (references only; the text comes from the Bible data).
// You can edit, add or remove prayers here: keep the same shape.
self.SELAH_PRAYERS = [
  { id:'lords', cat:'Jesus taught us', title:"The Lord's Prayer", scripture:'MAT.6.9-13',
    intro:"These are Jesus' own words, when He taught His disciples how to pray. Shown straight from the Bible." },

  { id:'communion', cat:'Jesus taught us', title:'Holy Communion',
    intro:'Pray this as you come to the Lord\'s Table. The verses below show what Jesus did on the night He was betrayed.',
    text:`Lord Jesus, as I come to Your table, I remember You.
Thank You for Your body, given for me, and for Your blood, poured out for the forgiveness of my sins.
Search my heart, Lord. Show me anything I need to confess, and I lay it down before You now.
I receive Your forgiveness and Your grace. Help me to forgive others as You have forgiven me.
As I eat this bread and drink this cup, I remember Your death and look forward to the day You come again.
Thank You for the new covenant in Your blood, and for making me one with You and with Your people.
Fill me with Your life and strength, so that I may live for You.
In Your name I pray, Amen.`,
    refs:['1CO.11.23', '1CO.11.24', '1CO.11.25', '1CO.11.26', '1CO.11.28', 'JHN.6.35'] },

  { id:'salvation', cat:'Salvation', title:'Prayer of salvation',
    intro:'If you want to give your life to Jesus, you can pray this from your heart. The words matter less than the faith behind them.',
    text:`Heavenly Father,
I come to You just as I am. I know that I have sinned and fallen short, and I cannot save myself.
I believe that Jesus is Your Son, that He died on the cross for my sins, and that You raised Him from the dead.
Please forgive me and wash me clean. I turn away from my sin and I turn to You.
Jesus, I receive You as my Lord and Saviour. Come into my life and make me new.
Fill me with Your Holy Spirit and help me to follow You every day.
Thank You for loving me and for giving me eternal life.
In Jesus' name, Amen.`,
    refs:['ROM.10.9', 'ROM.10.10', 'JHN.3.16', '1JN.1.9', '2CO.5.17'] },

  { id:'lovedones', cat:'Salvation', title:'For loved ones to know Jesus',
    text:`Father, I lift up the people I love who do not yet know You.
Open their eyes to see Your love and their hearts to receive it.
Send the right people across their path, and let my life point them to You.
Soften every hard place, break every lie, and draw them close by Your Spirit.
I trust You with them, because You love them even more than I do.
In Jesus' name, Amen.`,
    refs:['2PE.3.9', 'ACT.16.31', 'JHN.6.44'] },

  { id:'husband', cat:'Family', title:'For my husband',
    text:`Father, thank You for my husband. I ask You to bless him and keep him.
Give him wisdom for every decision, strength for his work, and peace in his heart.
Help him to love You first and to lead our home with kindness and courage.
Protect him from temptation, discouragement and harm.
Grow our love for each other, and help us to forgive quickly and speak gently.
Let our marriage honour You.
In Jesus' name, Amen.`,
    refs:['EPH.5.25', 'PRO.3.5', 'JOS.1.9', 'COL.3.14'] },

  { id:'wife', cat:'Family', title:'For my wife',
    text:`Father, thank You for my wife. She is a gift from You.
Bless her with joy, rest and good health. Fill her with Your peace when she is tired or worried.
Help me to love her as Christ loves the church: to listen, to honour her, and to serve her well.
Protect her, strengthen her, and let her know how deeply she is loved by You and by me.
Make our home a place of grace and laughter.
In Jesus' name, Amen.`,
    refs:['PRO.31.10', 'PRO.31.30', '1PE.3.7', 'EPH.5.25'] },

  { id:'son', cat:'Family', title:'For my son',
    text:`Father, thank You for my son. He is Yours before he is mine.
Draw him close to You. Let him know Your love and walk in Your ways all his life.
Give him a brave and humble heart, good friends, and wisdom beyond his years.
Protect him from harm, from bad influences and from every lie of the enemy.
Help me to be the parent he needs: patient, present and full of grace.
In Jesus' name, Amen.`,
    refs:['PRO.22.6', 'ISA.54.13', 'PSA.127.3', 'JOS.1.9'] },

  { id:'daughter', cat:'Family', title:'For my daughter',
    text:`Father, thank You for my daughter. She is fearfully and wonderfully made.
Let her know who she is in You: loved, chosen and precious.
Guard her heart and mind. Surround her with friends who build her up.
Give her courage, kindness and wisdom, and keep her safe wherever she goes.
Help me to love her well and to point her to You every day.
In Jesus' name, Amen.`,
    refs:['PSA.139.14', 'PRO.31.30', 'JER.29.11', 'PRO.4.23'] },

  { id:'family', cat:'Family', title:'For my family',
    text:`Father, I bring my whole family to You.
Be the centre of our home. Fill it with Your peace, Your love and Your presence.
Heal what is broken between us. Teach us to be patient, to forgive and to speak kindly.
Provide for our needs, protect us day and night, and keep us close to You and to each other.
As for me and my house, we will serve You.
In Jesus' name, Amen.`,
    refs:['JOS.24.15', 'PSA.127.1', 'COL.3.13', 'PHP.4.19'] },

  { id:'protection', cat:'Protection', title:'Prayer for protection',
    text:`Father, You are my refuge and my fortress. I trust in You.
Cover me and my family with Your protection today: at home, on the road, at work and at school.
Keep us from accidents, sickness, danger and every plan of the enemy.
Send Your angels to watch over us. When I am afraid, remind me that You are with me.
I rest under the shadow of Your wings.
In Jesus' name, Amen.`,
    refs:['PSA.91.1', 'PSA.91.2', 'PSA.91.11', 'PSA.121.7', '2TH.3.3'] },

  { id:'morning', cat:'Daily', title:'Morning prayer',
    text:`Good morning, Father. Thank You for this new day and for Your mercies that are new every morning.
I give You this day: my plans, my work, my words and my thoughts.
Lead me in the way I should go. Help me to love the people I meet and to do what is right.
Fill me with Your Spirit so that my life brings You glory today.
In Jesus' name, Amen.`,
    refs:['PSA.118.24', 'LAM.3.22', 'LAM.3.23', 'PSA.143.8'] },

  { id:'night', cat:'Daily', title:'Night prayer',
    text:`Father, thank You for carrying me through this day.
Forgive me where I fell short, and help me to forgive others too.
I give You every worry that is still on my mind. You never sleep, so I can.
Watch over me and my family tonight and give us peaceful, restful sleep.
In Jesus' name, Amen.`,
    refs:['PSA.4.8', 'PSA.121.4', '1PE.5.7'] },

  { id:'peace', cat:'Heart', title:'When I am anxious',
    text:`Father, my heart is heavy and my mind is racing. I bring it all to You.
You tell me not to worry about anything, but to pray about everything. So here I am.
Take this fear and give me Your peace, the peace that passes understanding.
Remind me that You are in control and that You care for me.
Help me to trust You one step at a time.
In Jesus' name, Amen.`,
    refs:['PHP.4.6', 'PHP.4.7', '1PE.5.7', 'ISA.26.3', 'ISA.41.10'] },

  { id:'healing', cat:'Heart', title:'Prayer for healing',
    text:`Father, You are the God who heals. I bring this sickness and pain to You.
Touch my body (or the one I'm praying for) with Your healing power. Give wisdom to the doctors and strength for each day.
Where healing takes time, give patience and comfort. Where there is fear, give peace.
I trust Your love and Your goodness, whatever comes.
In Jesus' name, Amen.`,
    refs:['JER.17.14', 'JAS.5.15', 'PSA.103.3', 'PSA.147.3'] },

  { id:'guidance', cat:'Heart', title:'For wisdom and guidance',
    text:`Father, I need Your wisdom. You promise to give it generously to all who ask, so I am asking.
Show me the way I should go. Open the right doors and close the wrong ones.
Help me not to lean on my own understanding, but to trust You with all my heart.
Give me peace about Your will and courage to follow it.
In Jesus' name, Amen.`,
    refs:['JAS.1.5', 'PRO.3.5', 'PRO.3.6', 'PSA.32.8'] },

  { id:'forgiveness', cat:'Heart', title:'For forgiveness',
    text:`Father, I have sinned against You, and I am sorry. I don't want to hide it.
Thank You that when I confess, You are faithful to forgive and to cleanse me.
Create in me a clean heart and renew a right spirit within me.
And help me to forgive those who have hurt me, as You have forgiven me.
In Jesus' name, Amen.`,
    refs:['1JN.1.9', 'PSA.51.10', 'EPH.4.32', 'PSA.103.12'] },

  { id:'thanks', cat:'Daily', title:'Thanksgiving',
    text:`Father, thank You. Thank You for life, for breath, for family and friends, for food and shelter.
Thank You most of all for Jesus, and for Your love that never ends.
Help me to see Your goodness in the small things today and to give thanks in everything.
In Jesus' name, Amen.`,
    refs:['1TH.5.18', 'PSA.100.4', 'PSA.107.1'] },

  { id:'provision', cat:'Daily', title:'For work and provision',
    text:`Father, You know what I need before I ask. I trust You as my provider.
Bless the work of my hands. Give me favour, creativity and diligence.
Open doors of opportunity, and help me to be honest and generous with what You give.
I seek Your kingdom first, and I trust You to add everything else.
In Jesus' name, Amen.`,
    refs:['PHP.4.19', 'MAT.6.33', 'COL.3.23', 'DEU.8.18'] },

  { id:'house', cat:'Protection', title:'House cleansing prayer',
    intro:'A prayer to cover your home, family and everything precious to you. Translated from Afrikaans. YHWH is the Hebrew name of Almighty God, and Yeshua Ha-Mashiach means Jesus the Messiah. Where it says [names], speak the names of the people you are praying for.',
    text:`YHWH, we come to You in the Name of Yeshua Ha-Mashiach. We thank You that You are YHWH Almighty, the great I AM. Thank You, YHWH, that You have given us all authority over the enemy, and that nothing can harm us (Luke 10:19).
We bind every evil spirit and demon that wants to steal or stop this prayer, in the Name of Yeshua Ha-Mashiach. We send them under the feet of Yeshua Ha-Mashiach as a footstool and make their works powerless.
YHWH, we ask You to station Your warring angels on this property, and to arrest any unwelcome human spirit, spirit of the dead, spirit guide or familiar spirit, and remove them to beneath the footstool of Yeshua Ha-Mashiach, our Redeemer.
We forbid any interference with the work of the Holy Spirit, with our prayer, or as we place the Blood of Yeshua Ha-Mashiach on the house and the yard, in the Name of Yeshua Ha-Mashiach.
We stand against every line of communication (according to Ephesians 6:12) between the powers, world rulers, authorities, spiritual forces and demonic powers in the air, on the earth, in the heavenly realms and under the earth, in the waters on the earth and under the earth.
We now cut all ley lines over this property in the Name of Yeshua Ha-Mashiach, and we pray, YHWH, that You will destroy them.
YHWH, we ask You to fill our spiritual hands with the blood of Yeshua, and Holy Spirit, we ask You to help us apply it where we can see and where we cannot see. YHWH, in the Name of Yeshua Ha-Mashiach, we now close every physical and spiritual entrance and exit of this property; cover them and seal them with the Blood of the Lamb. This includes doors, door frames, the borehole, swimming pool, drainpipes, gates, windows, the water, gas and electricity supply, mirrors, telephone, computer, internet, fireplace, TV or satellite dish, pentagrams in books, or any other legal doorway for the enemy to come in, in the Name of Yeshua Ha-Mashiach. We pray, YHWH, that You will send angels to keep watch at these entrances and exits.
With our spiritual hands we place the blood of Yeshua on every water, gas and electrical appliance on this property, in the Name of Yeshua.
We stand against any witches, witchdoctors, sorcerers and magicians working against our family and property, in the Name of Yeshua Ha-Mashiach. We now cut off all communication with satan himself and close the doors, in the Name of Yeshua Ha-Mashiach.
We forbid any spirit from outside to enter this place for any reason whatsoever, and we forbid any evil spirit to be sent to any other place or person because of what happens here.
We now forbid any reinforcements coming from satan, in the Name of Yeshua Ha-Mashiach. YHWH, we ask You to bring confusion into the enemy's camp.
We refuse any meditation circles, and we isolate every demonic power from one another, in the Name of Yeshua Ha-Mashiach.
We stand against any curses, rituals, invocations, spells, offerings, altars, negative words spoken, judgments and condemnations raised or spoken against anyone in our family, in the holy Name of Yeshua Ha-Mashiach. Holy Spirit, we pray that You will make them powerless, destroy them with Your fire, burn them up and blow them away.
Thank You that You now blow out every candle lit in rituals against our family and loved ones, in the Name of Yeshua Ha-Mashiach. Thank You that You turn every curse into a blessing.
Holy Spirit, we ask You to help us seal off and close this property with the precious Blood of Yeshua, and to hide our family and property in the Spirit. We declare this house and yard Holy Ground.
YHWH, we pray that You will send a host of angels to stand around this property as protection, so that none of the enemy can come in, pass over it or move under it.
YHWH, we ask You to send ministering angels to serve and protect us in and around the house today and tonight, in the Name of Yeshua Ha-Mashiach.
We pray that You will now place us and all our circumstances under Your control and protection, and cover everything with the precious Blood of Yeshua. Yeshua Ha-Mashiach, this includes:
• [names of our family]
• (other family we want to include)
• Our house or flat
• Our finances
• Our pet(s)
• Our vehicle(s)
• [names]'s work
• Everything else that is precious to us
Thank You for Your Word in Revelation 12:11, which says that we have overcome the enemy by the Blood of the Lamb and by the word of our testimony.
In the Name of Yeshua Ha-Mashiach and the powerful working of the Holy Spirit.
Amen.`,
    refs:['LUK.10.19', 'EPH.6.12', 'REV.12.11', 'PSA.91.11', 'PSA.34.7', 'ISA.54.17'] },

  { id:'jabez', cat:'Prayers from Scripture', title:'The prayer of Jabez', scripture:'1CH.4.9-10',
    intro:'A short prayer hidden in a list of names in 1 Chronicles. Shown straight from the Bible, with a guide below on how to pray it today.',
    guide:[
      ['Who was Jabez?', 'We know very little about him: two verses in a long family list. His mother named him Jabez because she bore him in pain, and his name sounds like the Hebrew word for pain or sorrow. Yet the Bible says he was more honourable than his brothers. He did not let a painful start decide his story. He took it to God.'],
      ['What he asked for', 'Read the verse above and notice four requests:\n1. Blessing: he asked God Himself to bless him, richly and truly, not just for good luck.\n2. More room: he asked for his border to grow, which means more opportunity and more responsibility for God\u2019s purposes.\n3. God\u2019s hand: he wanted God\u2019s presence and power with him in the bigger life he asked for.\n4. Protection: he asked to be kept from harm, so that it would not bring him pain.\nAnd the Bible simply says that God gave him what he asked.'],
      ['Why pray it today', 'God invites us to ask Him for good things, like a father who loves to give to his children. Jabez shows that your past or your name does not limit what God can do. It is also a prayer of dependence: asking for more of God’s blessing and presence, not for more of our own strength.'],
      ['How to pray it', '• Make it personal. Turn each line into your own words: what would blessing, more territory, God’s hand and protection look like in your family, work and ministry this week?\n• Pray it daily for 30 days, and write down the doors God opens (add them to Glory to God in the Pray tab).\n• Ask for territory for God’s purposes: more people to love, serve and tell about Jesus.\n• Seek His kingdom first. It is not a magic formula or a promise of riches; it is asking a good Father to bless, lead and keep you.\n• Pray it for others too: your children, your church, your business.'],
    ],
    refs:['MAT.7.11', 'JAS.1.17', 'MAT.6.33', 'PSA.121.7'] },

  { id:'jabez-today', cat:'Prayers from Scripture', title:'Praying like Jabez today',
    intro:'A personal prayer that follows the four requests of Jabez. Pray it in your own words as you grow familiar with it.',
    text:`Father, I come to You as Jabez did, with a full heart and empty hands.
Bless me indeed, Lord. Not with what the world calls blessing, but with Your favour, Your goodness and Your peace.
Enlarge my territory. Give me more room to serve You: more people to love, more opportunities to do good, and a bigger heart for the work You have for me.
Let Your hand be with me. I don't want a bigger life without You in it. Guide me, strengthen me and go before me.
Keep me from evil, Lord. Protect me and my family from harm, and keep me from causing pain to others.
I trust You to answer as a good Father, in Your way and Your time. Everything You give, I give back to You for Your glory.
In Jesus' name, Amen.`,
    refs:['1CH.4.10', 'MAT.6.33', '2CO.9.8', 'PSA.121.7', 'JHN.15.5'] },

  { id:'aaronic', cat:'Blessings', title:'The Aaronic blessing', scripture:'NUM.6.24-26',
    intro:'The blessing God gave Aaron and his sons to speak over His people, still spoken over families and churches today. Shown straight from the Bible.',
    guide:[
      ['What it means', 'It has three parts, each naming the LORD (YHWH):\n1. Blessing and keeping: God’s goodness poured out, and His protection guarding you.\n2. His face shining on you: His delight and favour, and His grace you don’t earn.\n3. His face turned toward you: His full attention and acceptance, bringing peace (shalom): wholeness in every part of life.'],
      ['Why speak it', 'Right after the blessing, God says that when His name is spoken over His people, He Himself will bless them (verse 27). It is not a wish; it is God’s own blessing, given to be spoken.'],
      ['How to use it', '• Speak it over your children at bedtime, with your hand on their head, and use their name.\n• Pray it over your spouse, your home, or a friend going through a hard time.\n• Close family devotions or a church gathering with it.\n• Pray it for yourself in the morning, and receive it.'],
    ],
    refs:['NUM.6.27', 'PSA.67.1', 'EPH.1.3'] },

  { id:'bless-jude', cat:'Blessings', title:'Able to keep you from falling', scripture:'JUD.1.24-25',
    intro:'A blessing of praise from the end of Jude: God is able to keep you and present you before Him with joy.' },

  { id:'bless-grace', cat:'Blessings', title:'The grace, love and fellowship', scripture:'2CO.13.14',
    intro:'Paul’s closing blessing in the name of the Father, Son and Holy Spirit. Often spoken at the end of a service.' },

  { id:'bless-hope', cat:'Blessings', title:'The God of hope', scripture:'ROM.15.13',
    intro:'A blessing for joy, peace and overflowing hope by the power of the Holy Spirit.' },

  { id:'bless-peace', cat:'Blessings', title:'The God of peace make you complete', scripture:'HEB.13.20-21',
    intro:'A blessing that God will equip you with everything good to do His will.' },

  { id:'bless-sanctify', cat:'Blessings', title:'Kept whole: spirit, soul and body', scripture:'1TH.5.23-24',
    intro:'A blessing for God to make you holy through and through, and a reminder that He is faithful to do it.' },

  { id:'bless-trouble', cat:'Blessings', title:'In the day of trouble', scripture:'PSA.20.1-5',
    intro:'A blessing to pray over someone facing a hard day: that God answers, protects, helps and gives them the desires of their heart.' },

  { id:'bless-power', cat:'Blessings', title:'Strengthened with power', scripture:'EPH.3.16-19',
    intro:'Paul’s prayer that you would be strengthened by the Spirit and know the love of Christ that goes beyond knowledge.' },

  { id:'bless-keep', cat:'Blessings', title:'The LORD will keep you', scripture:'PSA.121.7-8',
    intro:'A blessing of protection for travel, for children leaving home, and for every going out and coming in.' },

  { id:'bless-always', cat:'Blessings', title:'Peace at all times', scripture:'2TH.3.16',
    intro:'A short blessing of peace in every situation, and the Lord’s presence with you.' },

  { id:'bless-health', cat:'Blessings', title:'That you may prosper and be in health', scripture:'3JN.1.2',
    intro:'John’s blessing for a friend: that all goes well with them, body and soul.' },

  { id:'praise', cat:'Glory to God', title:'A prayer of praise',
    intro:'Sometimes we only need to give Him glory: not asking for anything, just praising Him for who He is.',
    text:`Glory to You, Father, Son and Holy Spirit.
You are holy, You are good, and Your love endures forever.
You made the heavens and the earth, and You hold all things together.
You saw me when no one else did. You saved me, You carry me, and You never let me go.
I praise You for every answered prayer, every open door, and every closed one that protected me.
Not to us, Lord, not to us, but to Your name be the glory.
I give You my day, my family and my life. Be lifted high in all of it.
In the name of Jesus, Amen.`,
    refs:['PSA.115.1', 'PSA.103.1', 'PSA.103.2', 'REV.4.11', '1CH.29.11', 'PSA.150.6'] }
];
self.SELAH_PRAYER_CATS = ['Jesus taught us', 'Blessings', 'Prayers from Scripture', 'Glory to God', 'Salvation', 'Family', 'Protection', 'Daily', 'Heart'];

// Names of God: [name, Hebrew, meaning, when to call on this name, where it appears (reference only; the verse text comes from the Bible data)]
self.SELAH_NAMES = [
  ['YHWH (Yahweh)', 'יהוה', 'I AM WHO I AM. God’s personal, covenant name: the One who always is, and never changes.', 'When you need to know God is truly with you, faithful to His promises, and the same yesterday, today and forever.', 'EXO.3.14'],
  ['Elohim', 'אלהים', 'God, the mighty Creator.', 'When life feels like chaos and you need Him to bring order, a new beginning, or to create something out of nothing.', 'GEN.1.1'],
  ['Adonai', 'אדני', 'Lord and Master.', 'When you surrender your plans, ask for direction, and say: not my will but Yours.', 'PSA.8.1'],
  ['El Shaddai', 'אל שדי', 'God Almighty, the All-Sufficient One.', 'When you face the impossible and know you are not enough on your own.', 'GEN.17.1'],
  ['El Elyon', 'אל עליון', 'God Most High.', 'When things feel out of control. He is above every power, ruler and situation.', 'PSA.91.1'],
  ['El Roi', 'אל ראי', 'The God who sees me.', 'When you feel overlooked, alone or misunderstood. He sees you and knows your name.', 'GEN.16.13'],
  ['El Olam', 'אל עולם', 'The Everlasting God.', 'In long seasons of waiting or grief. He does not grow tired, and His plans outlast every trouble.', 'ISA.40.28'],
  ['El Gibbor', 'אל גבור', 'Mighty God, the warrior God.', 'When you need strength and courage for a battle in front of you.', 'ISA.9.6'],
  ['YHWH Yireh (Jehovah Jireh)', 'יהוה יראה', 'The LORD will provide.', 'When you have a need: money, work, a way through. He sees ahead and provides.', 'GEN.22.14'],
  ['YHWH Rapha', 'יהוה רפאך', 'The LORD who heals.', 'When you or someone you love is sick, or carrying wounds of the heart.', 'EXO.15.26'],
  ['YHWH Nissi', 'יהוה נסי', 'The LORD is my banner.', 'When you are in a fight, spiritual or practical. Victory comes under His banner.', 'EXO.17.15'],
  ['YHWH Shalom', 'יהוה שלום', 'The LORD is peace.', 'When anxiety, fear or conflict fills your heart or your home.', 'JDG.6.24'],
  ['YHWH Raah (Rohi)', 'יהוה רעי', 'The LORD is my shepherd.', 'When you need guidance, care and someone to lead you to rest.', 'PSA.23.1'],
  ['YHWH Tsidkenu', 'יהוה צדקנו', 'The LORD our righteousness.', 'When guilt or shame says you are not good enough. In Him you are made right with God.', 'JER.23.6'],
  ['YHWH Mekoddishkem', 'יהוה מקדשכם', 'The LORD who makes you holy.', 'When you want to grow, break a habit, or be set apart for Him.', 'EXO.31.13'],
  ['YHWH Shammah', 'יהוה שמה', 'The LORD is there.', 'When you feel lonely, or move into a new place or season. He is already there.', 'EZK.48.35'],
  ['YHWH Tsevaot (Sabaoth)', 'יהוה צבאות', 'The LORD of Hosts, commander of heaven’s armies.', 'In spiritual warfare and when you need protection for your home and family.', 'PSA.46.7'],
  ['Abba', 'אבא', 'Father, the close and loving word a child uses.', 'When you need comfort, closeness, and to remember you are His child.', 'ROM.8.15'],
  ['Yeshua', 'ישוע', 'Jesus: YHWH saves.', 'When you need forgiveness, rescue and salvation, for yourself or someone you love.', 'MAT.1.21'],
  ['Yeshua Ha-Mashiach', 'ישוע המשיח', 'Jesus the Messiah, the Anointed One (the Christ).', 'When you pray with His authority, and when you crown Him King over your life.', 'JHN.1.41'],
  ['Immanuel', 'עמנואל', 'God with us.', 'When you need to know you are never alone, in any place or any trouble.', 'MAT.1.23'],
  ['Ruach HaKodesh', 'רוח הקדש', 'The Holy Spirit.', 'When you need help, comfort, wisdom, or power to live for Him.', 'JHN.14.26'],
];
// Glory to God: verses of praise (references only)
self.SELAH_PRAISE = ['PSA.150.6', 'PSA.103.1', 'PSA.103.2', 'PSA.115.1', 'PSA.34.1', 'PSA.34.3', '1CH.29.11', 'PSA.96.8', 'REV.4.11', 'ROM.11.36', 'EPH.3.20', 'EPH.3.21', 'JUD.1.24', 'JUD.1.25', '1TI.1.17', 'PSA.145.3'];

// ---------- Spiritual warfare (its own tab inside Pray). "teach" items are teaching guides with verses, not prayers. ----------
self.SELAH_PRAYERS.push(
  { id:'w-authority', cat:'Know your authority', title:'Your authority in Jesus', teach:true,
    intro:'Before you fight, know who you are and who is with you.',
    guide:[
      ['The battle is real', 'The Bible says our fight is not against people but against spiritual forces of evil. The devil comes to steal, kill and destroy, and he works through lies, fear, temptation and accusation. But you do not fight alone, and you do not fight for victory: you fight from victory.'],
      ['Jesus has already won', 'At the cross Jesus disarmed the powers of darkness and triumphed over them. All authority in heaven and on earth belongs to Him, and He has given His followers authority over the power of the enemy.'],
      ['Where your authority comes from', '• You belong to Jesus: you are a child of God, forgiven and made right by His blood.\n• You act in His name, not your own strength or anger.\n• You stand on His Word: Jesus answered every temptation with Scripture.\n• You live under His lordship: submit to God first, then resist the devil, and he must flee.'],
      ['Keep the doors closed', 'Unconfessed sin, unforgiveness, bitterness, occult involvement and ongoing rebellion can give the enemy a foothold. Confess quickly, forgive freely and stay close to Jesus. That is half the battle won.'],
    ],
    refs:['EPH.6.12', 'COL.2.15', 'MAT.28.18', 'LUK.10.19', 'JAS.4.7', '1JN.4.4', 'JHN.10.10', 'EPH.4.27', 'REV.12.11'] },

  { id:'w-armour-word', cat:'The armour of God', title:'The armour of God', scripture:'EPH.6.10-18',
    intro:'God gives you armour for the battle. Read it straight from the Bible, then see what each piece means below.',
    guide:[
      ['Belt of truth', 'Hold on to what God says is true, and live honestly. Lies are the enemy’s first weapon.'],
      ['Breastplate of righteousness', 'You are made right with God through Jesus, and you choose to live rightly. It guards your heart against accusation and guilt.'],
      ['Shoes of the gospel of peace', 'Stand firm and ready to go, carrying the good news of peace with God wherever you walk.'],
      ['Shield of faith', 'Trust God’s promises. Faith puts out the fiery arrows of fear, doubt and temptation. (It’s the shield you collect in Selah too!)'],
      ['Helmet of salvation', 'Guard your mind with the certainty that you are saved and belong to Jesus.'],
      ['Sword of the Spirit', 'God’s Word: your one weapon for attack. Speak Scripture out loud against lies, as Jesus did.'],
      ['Praying always', 'The armour is worn in prayer: pray at all times in the Spirit, stay alert, and pray for other believers.'],
    ] },

  { id:'w-armour', cat:'The armour of God', title:'Putting on the armour (daily prayer)',
    intro:'Pray this each morning as you get dressed for the day.',
    text:`Father, I come to You in the name of Jesus. I am Yours, and I stand in Your strength, not my own.
I put on the belt of truth. Let me believe what You say about me, and live honestly before You.
I put on the breastplate of righteousness. I am made right with You by the blood of Jesus; guard my heart.
I put on the shoes of the gospel of peace. Make me steady, and ready to share Your good news today.
I take up the shield of faith. I trust Your promises, and I put out every fiery arrow of fear, lies and temptation.
I put on the helmet of salvation. Guard my mind; I know whose I am.
I take up the sword of the Spirit, Your Word. Bring Scripture to my mind when I need it.
Holy Spirit, help me to pray at all times, to stay alert, and to stand firm.
I submit myself to You, God, and I resist the devil. In the mighty name of Jesus, Amen.`,
    refs:['EPH.6.10', 'EPH.6.11', 'EPH.6.13', 'JAS.4.7', 'ROM.13.12'] },

  { id:'w-resist', cat:'Resist the devil', title:'Resisting an attack',
    intro:'When fear, temptation, heaviness or confusion hits, pray this out loud. Then speak the Sword verses.',
    text:`Father, I come to You in the name of Jesus. I submit my whole life to You again: my mind, my body, my emotions and my will.
I confess any sin that has opened a door, and I receive Your forgiveness. I close every door to the enemy by the blood of Jesus.
Satan, I resist you in the name of Jesus Christ. You have no authority over me, because I belong to Him. I refuse your lies, your fear and your accusations.
Every spirit of fear, heaviness, confusion and temptation, I command you to leave me now in the name of Jesus.
I take every thought captive and make it obey Christ. I choose to believe what God says about me.
Lord, fill me again with Your Holy Spirit, Your peace and Your joy. Thank You that greater is He who is in me than he who is in the world.
In the name of Jesus, Amen.`,
    refs:['JAS.4.7', '1PE.5.8', '1PE.5.9', '2CO.10.4', '2CO.10.5', '1JN.4.4', '2TI.1.7'] },

  { id:'w-temptation', cat:'Resist the devil', title:'How Jesus fought temptation', scripture:'MAT.4.1-11',
    intro:'Jesus answered every temptation with the words: it is written. Read how He did it, straight from the Bible.',
    guide:[
      ['What to learn from it', '• The devil attacked when Jesus was hungry and alone. Be alert when you are tired, hungry, lonely or stressed.\n• Each lie was answered with a specific verse. Know the Word for your battles.\n• The enemy even twisted Scripture. Read the Bible in context.\n• Jesus commanded him to leave, and he left. Then angels came and served Jesus.'],
    ] },

  { id:'w-power', cat:'Power of the Holy Spirit', title:'Praying for power', teach:true,
    intro:'You were never meant to live the Christian life, or fight spiritual battles, in your own strength.',
    guide:[
      ['God gives His Spirit to those who ask', 'Jesus promised that the Father will give the Holy Spirit to those who ask Him, and that His followers would receive power when the Spirit comes on them, to be His witnesses.'],
      ['How to pray for power', '• Come clean: confess sin and forgive others, so nothing blocks the flow.\n• Ask simply and boldly, as a child asks a good Father.\n• Receive by faith; thank Him even before you feel anything.\n• Ask again and again. The early church was filled more than once.\n• Use the power for its purpose: to love, to serve, to witness and to set people free.'],
      ['Signs of His power', 'Boldness to speak about Jesus, love for people, the fruit of the Spirit in your character, and the gifts of the Spirit (such as faith, healing, discernment and prophecy) used to build others up.'],
    ],
    refs:['LUK.11.13', 'ACT.1.8', 'ACT.4.31', 'EPH.5.18', 'EPH.3.16', '1CO.12.7', 'GAL.5.22', 'GAL.5.23'] },

  { id:'w-fill', cat:'Power of the Holy Spirit', title:'Prayer to be filled with the Spirit',
    text:`Father, thank You for the promise of Your Holy Spirit.
I confess my sins and I let go of all bitterness and unforgiveness. Wash me clean.
I give You every part of my life. I want You more than anything.
Holy Spirit, fill me now. Fill me with Your power, Your love, Your wisdom and Your boldness.
Give me the gifts You choose, so I can build up others and bring glory to Jesus.
Let Your fruit grow in me: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control.
Use me to bring hope, healing and freedom to the people around me.
I receive Your Spirit by faith, and I thank You. In Jesus' name, Amen.`,
    refs:['LUK.11.13', 'ACT.1.8', 'EPH.5.18', 'GAL.5.22', 'GAL.5.23', 'ACT.2.38'] },

  { id:'w-deliver-guide', cat:'Deliverance', title:'How to pray deliverance for someone', teach:true,
    intro:'Jesus set people free, and He sent His followers to do the same. Do it with love, humility and wisdom.',
    guide:[
      ['Prepare yourself', '• Put on the armour of God and cover yourself, everyone praying with you and the person with the blood of Jesus (see Before every battle).\n\u2022 Make sure you are right with God: confess, forgive, stay humble.\n• Pray beforehand, and fast if you can. Jesus said some kinds only come out by prayer (many Bibles add fasting).\n• Don’t go alone. Pray with a mature believer or with your church leaders.'],
      ['Love and safety first', '• Only pray with the person’s permission, and for a child, with a parent present.\n• Never shout at, hold down, hurt, shame or frighten anyone. Speak to the enemy with authority, and to the person with gentleness.\n• Not every struggle is a demon. Depression, anxiety, trauma, addiction and illness often need doctors and counsellors as well as prayer. Pray, and encourage professional help. Never tell anyone to stop medication or treatment.\n• If someone is in danger of harming themselves or others, get emergency help first.'],
      ['Steps of freedom', '1. Lead them to Jesus. Freedom comes from Him; make sure they want Him as Lord.\n2. Repent: they confess sin and turn from it.\n3. Renounce: they say no out loud to any occult involvement, curses, vows or agreements with darkness, and give up anything connected to it.\n4. Forgive: they choose to forgive those who hurt them. Unforgiveness keeps doors open.\n5. Break the hold: in Jesus’ name, break every curse and ungodly tie, and close every door by His blood.\n6. Command: calmly command any evil spirit to leave in the name of Jesus Christ. Be specific if the Spirit shows you. Keep it short and confident.\n7. Fill: ask the Holy Spirit to fill every place that has been emptied.\n8. Bless and thank God.'],
      ['After deliverance', 'Freedom is kept by following Jesus: reading the Word, prayer, worship, a good church, and accountability. Jesus warned that an empty house can be re-entered, so help them stay filled and close to Him. Keep checking on them with love.'],
    ],
    refs:['MRK.16.17', 'LUK.10.17', 'LUK.10.20', 'ACT.16.18', 'MRK.9.29', 'LUK.11.24', 'LUK.11.25', 'LUK.11.26', 'JHN.8.36', 'GAL.5.1'] },

  { id:'w-deliver-self', cat:'Deliverance', title:'Prayer for my own freedom',
    intro:'Pray this out loud, slowly, adding anything specific the Holy Spirit brings to mind.',
    text:`Lord Jesus, I believe You are the Son of God, that You died for my sins and rose again. I give You my whole life.
I confess my sins to You, especially [name them], and I turn away from them. Thank You for Your forgiveness.
I choose to forgive everyone who has hurt me, including [names]. I release them to You.
I renounce every involvement I or my family have had with the occult, witchcraft, fortune-telling, false gods and every agreement with darkness. I give everything to Jesus.
In the name of Jesus Christ, I break every curse, every ungodly soul tie and every hold the enemy has had over my life, and I close every door by the blood of Jesus.
Every evil spirit that has tormented me, I command you to leave me now in the name of Jesus Christ, and never return.
Holy Spirit, fill every part of me: my mind, my emotions, my body and my will. I am free, because the Son has set me free.
Thank You, Jesus. In Your name, Amen.`,
    refs:['JHN.8.36', '1JN.1.9', 'COL.1.13', 'GAL.5.1', 'ROM.8.1'] },

  { id:'w-deliver-other', cat:'Deliverance', title:'Praying freedom over someone',
    intro:'Pray this with the person, after they have chosen Jesus, repented, renounced and forgiven (see the guide above). Put your hand on their shoulder only if they are comfortable with it.',
    text:`Father, thank You for [name]. Thank You that You love them and that Jesus died to set them free.
We stand together in the name of Jesus Christ, who has all authority in heaven and on earth.
By the blood of Jesus we break every curse, every ungodly tie and every hold of darkness over [name], and we close every door the enemy has used.
In the name of Jesus Christ, we command every evil spirit troubling [name] to leave now, quietly and completely, and go where Jesus sends you. You have no right to stay.
Lord, heal every wound those things have caused. Restore their mind, their emotions and their body.
Holy Spirit, fill [name] now with Your presence, Your peace and Your joy. Fill every empty place.
Father, keep them close to You. Surround them with Your people and Your Word.
Thank You, Jesus, that whom the Son sets free is free indeed. Amen.`,
    refs:['MAT.10.8', 'MRK.16.17', 'LUK.4.18', 'ACT.10.38', 'JHN.8.36'] },

  { id:'w-heal-guide', cat:'Healing', title:'How to pray for the sick', teach:true,
    intro:'Jesus healed the sick and told His followers to pray for healing too. Here is a simple, loving way to do it.',
    guide:[
      ['Simple steps', '1. Ask: what is wrong, and may I pray for you?\n2. Listen to the person, and to the Holy Spirit.\n3. With their permission, gently place a hand on their shoulder or on the painful area if appropriate. Anointing with oil is a biblical option too.\n4. Pray short and in faith, in the name of Jesus: thank God, command the sickness or pain to go, and speak healing and life.\n5. Check: ask them how they feel now, or to test it carefully.\n6. Pray again if needed. Jesus Himself laid His hands on one man twice.\n7. Thank God for whatever He does, and bless them.'],
      ['Wisdom and care', '• Keep seeing the doctor and taking medicine. God heals through doctors too, and a doctor should confirm a healing.\n• Never tell someone they were not healed because of a lack of faith. That brings shame, not healing.\n• Confess sin and forgive; James links confession, prayer and healing.\n• Call the elders of your church to pray, as James teaches.\n• Keep praying and keep loving, even when healing does not come yet. God is good, and He is with them.'],
    ],
    refs:['JAS.5.14', 'JAS.5.15', 'JAS.5.16', 'MRK.16.18', 'MAT.10.8', 'ISA.53.5', 'MRK.8.25', 'PSA.103.3'] },

  { id:'w-heal-other', cat:'Healing', title:'Praying healing over someone',
    text:`Father, thank You for [name], and thank You that You are YHWH Rapha, the LORD who heals.
Thank You that Jesus carried our sicknesses and bore our pains, and by His wounds we are healed.
In the name of Jesus, we speak to this [sickness/pain] and command it to go. Every infection, every disease, every pain, leave now in the name of Jesus.
Lord, we ask You to restore [name]'s body to full health: every cell, organ, bone and system working the way You made it to work.
Heal their emotions and their heart as well, and give them Your peace.
Give wisdom to their doctors and nurses, and let every treatment work.
We thank You for what You are doing, and we give You all the glory.
In the name of Jesus, Amen.`,
    refs:['EXO.15.26', 'ISA.53.4', 'ISA.53.5', 'MAT.8.17', 'JER.17.14', 'JAS.5.15'] },

  { id:'w-heal-self', cat:'Healing', title:'When I need healing',
    text:`Lord Jesus, You are my healer. You know my body, my pain and my fears.
I bring You this sickness, and I ask You to heal me.
I forgive anyone I have held anything against, and I confess my sins, so that nothing stands between us.
By Your wounds I am healed. I receive Your healing touch now, in my body, my mind and my emotions.
Give me strength for each day, wisdom for my doctors, and peace while I wait.
Whatever happens, I trust You, and I know You will never leave me.
In Jesus' name, Amen.`,
    refs:['JER.17.14', 'PSA.103.2', 'PSA.103.3', 'ISA.53.5', '3JN.1.2', 'PSA.30.2'] },

  { id:'w-house', cat:'Protect your home', title:'House cleansing prayer', link:'house' },
  { id:'w-protect', cat:'Protect your home', title:'Prayer for protection', link:'protection' },
);
self.SELAH_PRAYERS.push(
  { id:'w-cover', cat:'Before every battle', title:'Covered by the blood, dressed in armour',
    intro:'Pray this before you resist the enemy, pray for deliverance or healing, or cleanse your home. You never go into battle uncovered or unarmed.',
    text:`Father, I come to You in the name of Jesus. Search my heart, and show me anything I need to confess. I confess it now and receive Your forgiveness. I forgive everyone who has hurt me.
Lord Jesus, I plead Your precious blood over myself: my spirit, soul and body, my mind, my emotions and my will. By Your blood I am forgiven, cleansed, redeemed and made Yours.
I cover with the blood of Jesus my family, [names], my home and everything You have given me, and everyone praying with me. As the blood on the doorposts protected Your people in Egypt, let Your blood be my covering now.
I put on the whole armour of God: the belt of truth, the breastplate of righteousness, the shoes of the gospel of peace, the shield of faith, the helmet of salvation and the sword of the Spirit, which is Your Word.
Holy Spirit, fill me afresh. Give me Your wisdom, discernment, love and boldness. Lead me in this battle and let nothing be done in my own strength.
I submit to You, God, and I stand in the authority of Jesus. No weapon formed against us will prosper. We overcome by the blood of the Lamb and the word of our testimony.
In the mighty name of Jesus, Amen.`,
    guide:[
      ['Why the blood of Jesus?', 'The Bible says we are forgiven and redeemed through His blood, that it cleanses us from all sin, that it gives us bold access to God, and that believers overcome the accuser by the blood of the Lamb. Covering yourself with the blood is not a magic formula. It is declaring by faith that you are forgiven, you belong to Jesus, and you stand under His protection, not your own.'],
      ['Why the armour?', 'God tells us to put on the whole armour so we can stand. Every piece is Jesus Himself: His truth, His righteousness, His peace, faith in Him, His salvation and His Word. Put it on before you engage, and stay in it.'],
    ],
    refs:['EPH.1.7', '1JN.1.7', 'HEB.10.19', 'EXO.12.13', 'REV.12.11', 'EPH.6.11', 'EPH.6.13'] },
);
self.SELAH_WAR_CATS = ['Before every battle', 'Know your authority', 'The armour of God', 'Resist the devil', 'Power of the Holy Spirit', 'Deliverance', 'Healing', 'Protect your home'];
// Sword of the Spirit: verses to speak out loud in battle (references only; the text comes from the Bible data)
self.SELAH_SWORD = [
  ['Victory', ['ROM.8.37', '1CO.15.57', '2CO.2.14', '1JN.5.4', 'REV.12.11']],
  ['Authority', ['LUK.10.19', 'JAS.4.7', '1JN.4.4', 'COL.2.15', 'PHP.2.10']],
  ['Protection', ['PSA.91.1', 'PSA.91.11', 'ISA.54.17', '2TH.3.3', 'PRO.18.10']],
  ['Against fear', ['2TI.1.7', 'ISA.41.10', 'PSA.27.1', 'PSA.56.3', 'JOS.1.9']],
  ['Against lies and accusation', ['ROM.8.1', 'JHN.8.32', '2CO.5.17', 'ROM.8.33', 'EPH.1.7']],
  ['Healing', ['ISA.53.5', 'EXO.15.26', 'PSA.103.3', 'JER.17.14', 'MAT.8.17']],
  ['Freedom', ['JHN.8.36', 'GAL.5.1', 'COL.1.13', '2CO.3.17', 'LUK.4.18']],
];

// ---------- Fasting (Pray tab → Fasting). Types, a guide, safety, and prayers; verses are references only. ----------
self.SELAH_FAST = {
  types: [
    ['Partial (Daniel) fast', 'Simple food only: vegetables, fruit, grains and water. No meat, sweets or rich food.', 'DAN.10.3', 'daniel'],
    ['One meal', 'Skip one meal a day and spend that time with God instead.', 'MAT.6.17', 'meal'],
    ['Sunrise to sunset', 'No food during the day; eat a simple meal in the evening.', 'JDG.20.26', 'sunset'],
    ['Normal fast', 'No food, only water, for a set time. Start short.', 'MAT.4.2', 'normal'],
    ['Media or habit fast', 'Give up your phone, social media, TV or another habit for a season, and give that time to God. A good choice if you can’t fast from food.', '', 'media'],
  ],
  guide: [
    ['Why fast?', 'Jesus said when you fast, not if. Fasting is not a way to earn anything from God. It is a way of saying: I want You more than food, comfort or distraction. People in the Bible fasted to seek God’s face, to repent and return to Him, to ask for guidance and protection, to grieve, and to pray for breakthrough and freedom.'],
    ['How to fast', '1. Decide why: write down what you are seeking God for.\n2. Choose the type and how long. If you are new to fasting, start small: one meal or one day.\n3. Begin with prayer (there’s one below).\n4. When you feel hungry, turn it into a reminder to pray, and fill meal times with the Word and worship.\n5. Keep it between you and God. Jesus said not to look miserable or announce it.\n6. End with thanks, write down what God showed you, and ease back into eating gently.'],
    ['Stay safe', '• Don’t fast from food if you are pregnant or breastfeeding, are under 18, have diabetes or another medical condition, take medicine that must be taken with food, or have ever struggled with eating. Choose a media or habit fast instead, and talk to your doctor before any food fast.\n• Keep drinking water.\n• Stop and eat if you feel faint, dizzy, confused or unwell.\n• Never fast to lose weight or to punish yourself. That is not what fasting is for.\n• Going without water as well is only for very short times and is not safe for most people.'],
  ],
  refs: ['MAT.6.16', 'MAT.6.17', 'MAT.6.18', 'ISA.58.6', 'JOL.2.12', 'EZR.8.23', 'ACT.13.2', 'NEH.1.4'],
};
self.SELAH_PRAYERS.push(
  { id:'f-start', cat:'Fasting', title:'Beginning a fast',
    text:`Father, I set this time apart for You. I'm not fasting to earn anything, but because I want You more than anything.
I'm seeking You for [what you are fasting for]. I lay it before You.
When I feel hungry, remind me to pray. Fill me with Your Word, Your presence and Your peace.
Keep me humble and keep this between You and me. Give me strength, and keep my body safe.
Speak to me, Lord. Break every chain, open my eyes, and lead me in Your way.
In Jesus' name, Amen.`,
    refs:['MAT.6.17', 'MAT.6.18', 'JOL.2.12', 'ISA.58.6'] },
  { id:'f-during', cat:'Fasting', title:'When the fast gets hard',
    text:`Lord, I'm hungry, tired and weak. But You are my strength.
Jesus, You fasted in the wilderness and You overcame every temptation with the Word of God. Help me to do the same.
I don't live by bread alone, but by every word that comes from You. Feed me with Your Word now.
Keep my eyes on why I'm doing this, and keep my heart soft and joyful.
I trust You with what I'm asking for. Thank You that You hear me.
In Jesus' name, Amen.`,
    refs:['MAT.4.4', 'ISA.40.31', 'PSA.73.26', '2CO.12.9'] },
  { id:'f-break', cat:'Fasting', title:'Breaking the fast',
    text:`Father, thank You for carrying me through this fast.
Thank You for every moment with You, everything You showed me, and every prayer You heard.
I trust You to answer in Your way and Your time. Let what You did in me during this fast stay with me.
Bless this food, and help me to always hunger for You more than anything else.
In Jesus' name, Amen.`,
    refs:['PSA.34.8', 'MAT.5.6', 'PHP.4.6', '1TH.5.18'] },
);

/* ---------- Feasts of the Lord (Leviticus 23). Plain-word summaries; every verse is loaded from the Bible, never typed here.
   Dates are worked out in the app from the Hebrew calendar on the phone. kind: how to find the date. ---------- */
self.SELAH_FEASTS = {
  intro: [
    'God gave Israel set times to stop, gather and remember what He had done. Leviticus 23 calls them the feasts of the Lord.',
    'The New Testament does not add a separate list of holidays. Jesus and the first believers kept these feasts, and they show their full meaning in His life, death and resurrection and in the pouring out of the Holy Spirit.',
    'The Bible’s calendar follows the moon and the sun. Each day begins at sundown, and each month begins with the new moon, so the dates move on our calendar every year. A feast starts at sundown the evening before its first full day.',
    'Keeping these days is a choice, not a rule for salvation. Paul says no one should judge you about festivals: they are a shadow, and Christ is the reality (Colossians 2:16–17). Many believers find them a rich way to remember what Jesus has done.'
  ],
  introRefs: ['LEV.23.2', 'COL.2.16', 'COL.2.17'],
  sabbath: {
    name: 'The weekly Sabbath', he: 'שבת', heName: 'Shabbat', col: '#5C6B82',
    when: 'Every week, from Friday sundown to Saturday sundown',
    ot: 'A day of rest, remembering that God rested after creation and that He set His people free from slavery in Egypt.',
    nt: 'Jesus went to the synagogue on the Sabbath as His custom and taught there. He called Himself Lord over the Sabbath, and He healed people on it.',
    today: ['Put aside your normal work and shopping from Friday sundown to Saturday sundown.', 'Share a Friday evening meal with family or friends, read Scripture and pray together.', 'Rest, enjoy God’s creation, and gather with other believers to worship.'],
    refs: ['GEN.2.2', 'EXO.20.8', 'DEU.5.15', 'LUK.4.16', 'MRK.2.28']
  },
  feasts: [
    { id:'passover', short:'Passover', name:'Passover', he:'פסח', heName:'Pesach', col:'#E5484D', hdate:'14 Nisan', kind:{ m:'Nisan', d:14, evening:true },
      ot: 'In Egypt, the blood of a lamb on the doorposts meant the Lord passed over that house and spared the firstborn. That night God set Israel free.',
      nt: 'Jesus ate the Last Supper with His disciples at Passover and gave the bread and cup a new meaning. Paul calls Christ our Passover lamb, sacrificed for us.',
      today: ['Hold a Passover meal (a Seder) at sundown with unleavened bread (matzah), bitter herbs, and wine or grape juice.', 'Read the Exodus story in Exodus 12 side by side with the Last Supper in Luke 22 and 1 Corinthians 11.', 'Take time to thank Jesus, the Lamb of God, for His blood that sets you free.'],
      refs: ['EXO.12.13', 'LEV.23.5', 'LUK.22.15', '1CO.5.7', 'JHN.1.29'] },
    { id:'unleavened', short:'Unleavened Bread', name:'Feast of Unleavened Bread', he:'חג המצות', heName:'Chag HaMatzot', col:'#FF9F1A', hdate:'15–21 Nisan (7 days)', kind:{ m:'Nisan', d:15, days:7 },
      ot: 'For seven days Israel ate bread made without yeast, remembering how they left Egypt in a hurry, with no time for the dough to rise.',
      nt: 'Paul uses yeast as a picture of sin. He urges believers to keep the feast with sincerity and truth, not with malice and wickedness.',
      today: ['Before the feast, clear yeast and leavened bread out of your home (Exodus 12:19).', 'Eat unleavened bread for the seven days.', 'Use the week to ask God to show you sin to put away, and live in sincerity and truth.'],
      refs: ['LEV.23.6', 'EXO.12.19', '1CO.5.8'] },
    { id:'firstfruits', short:'Firstfruits', name:'Feast of Firstfruits', he:'יום הבכורים', heName:'Yom HaBikkurim', col:'#5DBB2E', hdate:'The day after the Sabbath during Unleavened Bread (a Sunday)', kind:{ firstfruits:true },
      ot: 'The first sheaf of the spring barley harvest was waved before the Lord, thanking Him and trusting Him for the rest of the harvest.',
      nt: 'Jesus rose from the dead on the Sunday of Passover week. Paul calls Him the firstfruits of those who have died: His resurrection is the promise of ours.',
      today: ['Gather with other believers to celebrate that Jesus is risen.', 'Read 1 Corinthians 15 together.', 'Give God the first and best of something: your time, your money or your day.'],
      refs: ['LEV.23.10', 'LEV.23.11', '1CO.15.20', '1CO.15.23'],
      extra: 'easter' },
    { id:'pentecost', short:'Pentecost', name:'Feast of Weeks (Pentecost)', he:'שבועות', heName:'Shavuot', col:'#2E8BFF', hdate:'6 Sivan, 50 days after Firstfruits', kind:{ m:'Sivan', d:6 },
      ot: 'Seven weeks after Firstfruits, two loaves of bread from the wheat harvest were offered to God. Jewish tradition also links this day to God giving the Law at Mount Sinai.',
      nt: 'On this very feast the Holy Spirit was poured out on the believers in Jerusalem. Later Paul hurried to be in Jerusalem for it.',
      today: ['Read Acts 2 and thank God for the gift of the Holy Spirit.', 'Pray to be filled with the Spirit and led by Him.', 'Share a meal of thanks for all God provides, spiritually and physically.'],
      refs: ['LEV.23.16', 'LEV.23.17', 'ACT.2.1', 'ACT.2.4', 'ACT.20.16'],
      extra: 'pentecost' },
    { id:'trumpets', short:'Trumpets', name:'Feast of Trumpets', he:'יום תרועה', heName:'Yom Teruah', col:'#8E7CFF', hdate:'1 Tishri', kind:{ m:'Tishri', d:1 },
      ot: 'A day of rest and a holy gathering, announced with loud trumpet blasts.',
      nt: 'Many believers connect it with the trumpet call that will announce Christ’s return and the resurrection of the dead.',
      today: ['Pause your normal work for a day of prayer and reading Scripture.', 'Blow a shofar (ram’s horn) if you have one.', 'Ask God to keep you ready and watching for Jesus’ return.'],
      refs: ['LEV.23.24', '1TH.4.16', '1CO.15.52'] },
    { id:'atonement', short:'Day of Atonement', name:'Day of Atonement', he:'יום הכפורים', heName:'Yom Kippur', col:'#6450DB', hdate:'10 Tishri', kind:{ m:'Tishri', d:10 },
      ot: 'The most solemn day of the year: a day of fasting and repentance, when the high priest entered the Most Holy Place to make atonement for the people.',
      nt: 'Hebrews explains that Jesus entered heaven itself once for all, with His own blood, and won eternal redemption. Acts mentions the Fast as a time of year.',
      today: ['Fast from sundown to sundown, as your health allows. You can track it under Fasting in the Pray tab.', 'Spend the day in prayer, honest self-examination and repentance.', 'Read Hebrews 9 and 10 and thank Jesus that He paid for your sin once for all.'],
      refs: ['LEV.23.27', 'LEV.16.30', 'HEB.9.12', 'HEB.10.10', 'ACT.27.9'],
      fastNote: true },
    { id:'tabernacles', short:'Tabernacles', name:'Feast of Tabernacles', he:'סוכות', heName:'Sukkot', col:'#3CCB9A', hdate:'15–21 Tishri, then the Eighth Day on 22 Tishri', kind:{ m:'Tishri', d:15, days:8 },
      ot: 'For seven days Israel lived in shelters made of branches, remembering how God sheltered them in the wilderness. A holy gathering followed on the eighth day. It is a feast of great joy.',
      nt: 'Jesus went up to Jerusalem for this feast and taught in the temple. On the last, great day He invited anyone who is thirsty to come to Him and drink.',
      today: ['Build a simple shelter (a sukkah) in your garden or on a patio and decorate it with branches and fruit.', 'Eat your meals in it during the week, remembering God’s protection and provision.', 'Gather with family or believers to worship with joy, especially on the first and eighth days.'],
      refs: ['LEV.23.42', 'LEV.23.36', 'JHN.7.2', 'JHN.7.37'] }
  ],
  extras: [
    { id:'purim', short:'Purim', name:'Purim', he:'פורים', heName:'Purim', col:'#E85DA0', hdate:'14 Adar', kind:{ m:'Adar', d:14 },
      ot: 'Remembers how God saved the Jewish people from Haman’s plot through Queen Esther and Mordecai. Days of feasting, joy, and gifts to friends and the poor.',
      refs: ['EST.9.22'] },
    { id:'hanukkah', short:'Hanukkah', name:'Feast of Dedication (Hanukkah)', he:'חנוכה', heName:'Hanukkah', col:'#1F78D6', hdate:'25 Kislev (8 days)', kind:{ m:'Kislev', d:25, days:8 },
      ot: 'Remembers when the temple in Jerusalem was cleansed and dedicated again, after it was defiled, about 160 years before Jesus was born.',
      nt: 'Jesus was in the temple courts in Jerusalem at the Feast of Dedication, in winter.',
      refs: ['JHN.10.22', 'JHN.10.23'] }
  ]
};
