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
    refs:['PHP.4.19', 'MAT.6.33', 'COL.3.23', 'DEU.8.18'] }
];
self.SELAH_PRAYER_CATS = ['Jesus taught us', 'Salvation', 'Family', 'Protection', 'Daily', 'Heart'];
