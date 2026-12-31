/* ─────────────────────────────────────────────────────────────
   RESTORE: everything you'll update regularly lives in this file.
   Edit the text between the quotes, save, and the site updates.
   ───────────────────────────────────────────────────────────── */
const SITE = {

  /* YOUR LOGO. Upload the file beside the others, then logo: 'logo.png'.
     Leave '' to keep the "Your logo" circle. */
  logo: 'logo.svg',

  /* CONNECT WITH US, at the bottom of every page */
  contacts: [
    { name: 'Restore', email: 'admin@ricerestore.org' },
    { name: 'Rachel Huber', email: 'rmh18@rice.edu' },
    { name: 'Devika Dua', email: 'dd83@rice.edu' }
  ],
  /* INSTAGRAM. Example: handle: '@restorerice', url: 'https://www.instagram.com/restorerice/' */
  instagram: { handle: '', url: '' },

  /* "RESTORE SO FAR" UPDATE on the landing page. Change this as things progress. */
  update: 'We’re working with our core team of clinicians and students to bring Restore to life.',

  /* STAT TILES. A tile appears under the update once you change its null to a number. */
  stats: [
    { value: null, label: 'Organizations listed', note: 'Places to find support and care' },
    { value: null, label: 'Clinical facilitators', note: 'Leading our support group' },
    { value: null, label: 'Guest speakers', note: 'Nutritionists, physicians and therapists' },
    { value: null, label: 'Sessions held', note: 'Groups and presentations' }
  ],

  /* BACKUP EVENTS. Once googleApiKey below is filled in, events come from Google Calendar
     and this list is not used. Times are Houston time, 24-hour.
     Leave start and end as '' if the time isn't set. */
  events: [
    { title: 'Core Members Meeting', date: '2027-01-13', start: '19:00', end: '20:00', place: '', note: 'See Google Calendar.' }
  ],

  /* GOOGLE CALENDAR. In Google Calendar: Settings > your calendar > Access permissions >
     Make available to public. Then Integrate calendar > copy the Calendar ID here. */
  googleCalendarId: 'c_a455f7bac79089ff455659da348e8e41b4bfeec4047cdf96b62834f82e686b6b@group.calendar.google.com',

  /* GOOGLE API KEY: lets the site read your public calendar, and nothing else.
     In Google Cloud, restrict it to your website address and to the Google Calendar API. */
  googleApiKey: 'AIzaSyCM4jEve7Ktd3LfI0glvfMoMekkQyfSuHg',

  /* BANNER at the top of every page. Type '' to remove it when the site is ready. */
  banner: 'This website is still in progress. Some information may not be accurate.',

  /* NEWSLETTER. The address your form service gives you, and the name of its email field.
     Kit: https://app.kit.com/forms/XXXX/subscriptions, field 'email_address'.
     Mailchimp: the form's action URL, field 'EMAIL'.
     Google Forms: https://docs.google.com/forms/d/e/XXXX/formResponse, field 'entry.123456'. */
  newsletterAction: 'https://app.kit.com/forms/10410578/subscriptions',
  newsletterField: 'email_address',

  /* DONATIONS. Swap in your own Project HEAL fundraising page if you set one up.
     referralCode shows on the donate page when filled in. */
  donateUrl: 'https://www.theprojectheal.org/donate',
  fundraiserUrl: 'https://project-heal.givecloud.co/fundraisers/rice-restore',
  referralCode: '',

  /* TEAM. Photos: name each file as shown in its photo line and upload it beside the other files.
     Until a file is there, the card shows a placeholder. */
  founders: [
    { name: 'Rachel Huber', role: 'Co-founder', photo: 'rachel.jpg',
      bio: ['Rachel is a senior (Class of 2027) at Rice University from Hanszen College, pursuing a BS in Biosciences with a minor in Neuroscience.', 'She has struggled with bulimia, binge eating disorder and other mental health challenges. She started opening up about them through Healthy Relationship Talk (HRT) panels during O‑Week, and now hopes to help other Rice students through their own challenges.'] },
    { name: 'Devika Dua', role: 'Co-founder', photo: 'devika.jpg',
      bio: ['Devika is a senior (Class of 2027) at Rice University from Lovett College and co-founder of Restore.', 'Her full bio is coming soon.'] },
    /* When you know who it is: fill in the name, set role to 'Social media chair', add a photo and bio, and delete open: true */
    { name: 'Social Media Chair', role: 'Coming soon', open: true, photo: '',
      bio: ['We’ll introduce our social media chair soon.', 'Rice student interested in joining us? Email admin@ricerestore.org.'] }
  ],

  /* CLINICIAN AND PROFESSIONAL PARTNERS */
  partners: [
    { name: 'Jennifer Feldmann, MD', role: 'Adolescent medicine physician', photo: 'feldmann.jpg',
      bio: ['Dr. Feldmann is a Houston physician in adolescent medicine and pediatrics whose areas of focus include eating disorders.', 'She earned her medical degree at Indiana University and completed her pediatrics residency and adolescent medicine fellowship at Baylor College of Medicine.'] },
    { name: 'Rebecca Berens, MD', role: 'Family physician, Vida Family Medicine', photo: 'berens.jpg',
      bio: ['Dr. Berens is a board-certified family physician and the owner of Vida Family Medicine in Houston. She uses intuitive eating and weight-inclusive care with her patients.', 'A Rice graduate, she earned her medical degree at Baylor College of Medicine and trained in family medicine at Georgetown University.'] },
    { name: 'Stephanie Nguyen, DO', role: 'Family medicine physician', photo: 'nguyen.jpg',
      bio: ['Dr. Nguyen is a family medicine physician in Houston who cares for children and adults.', 'She earned her medical degree at the Texas College of Osteopathic Medicine at UNT Health Science Center and completed her family medicine residency at Waco Family Medicine.'] }
  ],

  /* HELPFUL ORGANIZATIONS. Name each logo file as shown in its logo line and upload it beside the other files.
     Until a file is there, the card shows a "Logo" spot. */
  organizations: [
    { name: 'Rice University', role: 'Our home campus', logo: 'rice.png', url: 'https://wellbeing.rice.edu/',
      bio: ['Restore was started by Rice students, for Rice students.', 'On campus, Student Health Services and the Wellbeing and Counseling Center offer medical care and counseling, with appointments included in student fees.'] },
    { name: 'Eating Recovery Center', role: 'Eating disorder treatment center', logo: 'erc.png', url: 'https://www.eatingrecoverycenter.com/recovery-centers/houston',
      bio: ['Eating Recovery Center treats children, teens and adults with eating disorders.', 'Its Houston center on South Main Street offers structured care that adjusts as needs change.'] },
    { name: 'Monte Nido', role: 'Eating disorder treatment center', logo: 'monte-nido.png', url: 'https://www.montenido.com/locations/state/texas',
      bio: ['Monte Nido is a national eating disorder treatment provider.', 'Near Houston, it offers day treatment for adults and adolescents of all genders, and residential programs in Conroe for adult women and adolescent girls.'] },
    { name: 'National Eating Disorders Association', role: 'National nonprofit', logo: 'neda.png', url: 'https://www.nationaleatingdisorders.org/',
      bio: ['NEDA is a national nonprofit supporting people and families affected by eating disorders through education, screening and treatment resources.'] },
    { name: 'Houston Eating Disorders Specialists', role: 'Directory of local specialists', logo: 'heds.png', url: 'https://www.houstoneds.org/',
      bio: ['HEDS provides a directory of local Houston eating disorder specialists.', 'You can use it to find therapists, dietitians, psychiatrists, physicians and treatment programs.'] }
  ],

  /* GUEST SPEAKERS. Add each one once. They move from upcoming to past by themselves after the date.
     Example: { name: 'Name', title: 'Registered dietitian', topic: 'Navigating diet culture', date: '2027-02-10' } */
  speakers: [],

  /* HAND-PICKED MEDIA */
  /* Pictures: put the file in the images folder, then type its name in the photo line. '' leaves the space blank. */
  media: [
    { title: 'Mental Note', photo: 'media-mental-note.png', logo: '#ffffff', kind: 'Podcast', from: 'Eating Recovery Center', why: 'Real stories and conversations about the work and the beauty of recovery.', url: 'https://www.eatingrecoverycenter.com/mental-note-podcast/' },
    { title: 'What recovery actually looks like', photo: 'media-recovery.jpg', focus: '40% 22%', kind: 'Article', from: 'Eating Recovery Center', why: 'For anyone wondering what progress looks like day to day.', url: 'https://www.eatingrecoverycenter.com/resources/what-eating-disorder-recovery-progress-looks-like/' },
    { title: 'Eating disorder recovery myths', photo: 'media-myths.jpg', focus: '50% 18%', kind: 'Article', from: 'Eating Recovery Center', why: 'Beliefs that can keep people from asking for help.', url: 'https://www.eatingrecoverycenter.com/resources/eating-disorder-recovery-myths/' },
    { title: 'Resources for students', photo: 'media-students.png', logo: '#487bde', kind: 'Guide', from: 'NEDA', why: 'A collection put together with students in mind.', url: 'https://www.nationaleatingdisorders.org/grace-holland-cozine-resource-center-students/' },
    { title: 'How to help someone', photo: 'media-help.jpg', focus: '50% 60%', kind: 'Guide', from: 'NEDA', why: 'For friends, roommates and family who want to support well.', url: 'https://www.nationaleatingdisorders.org/how-to-help-a-loved-one/' },
    { title: 'Mindfulness activities', photo: 'media-mindfulness.jpg', focus: '30% 60%', kind: 'Exercises', from: 'Monte Nido', why: 'Something to try when you need a calmer moment.', url: 'https://www.montenido.com/alumni/mindfulness-activities' }
  ],

  /* WHAT DO I SAY? Examples on the Educational resources page. */
  friendTalk: [
    { moment: 'Starting the conversation', say: 'I care about you, and I’ve noticed you seem stressed lately. How are you doing?', avoid: 'Comments about their weight, their looks or what they eat.', why: 'It opens with care and lets them decide what to share.' },
    { moment: 'They say they’re fine', say: 'Okay, I won’t push. I’m here whenever you want to talk.', avoid: '“I know you’re lying.”', why: 'They may not be ready yet. This keeps the door open.' },
    { moment: 'They get upset', say: 'I’m sorry this is hard to hear. I brought it up because I care about you. We can stop for now.', avoid: 'Arguing, or trying to prove that you’re right.', why: 'Being upset doesn’t mean you did something wrong. Staying calm makes it easier to try again.' },
    { moment: 'They criticize their body', say: 'That sounds like a really hard way to feel. Do you want to talk about it, or do something else together?', avoid: '“But you look great!”', why: 'Even kind comments about looks keep the focus on looks.' },
    { moment: 'They open up to you', say: 'Thank you for telling me. What would help right now?', avoid: '“Just eat,” or stories about your own diet.', why: 'You don’t need to have answers. Being believed matters.' },
    { moment: 'They ask you to keep a secret', say: 'I won’t spread this around. But if I’m worried about your safety, I’ll need to bring in someone who can help.', avoid: '“I promise I won’t tell anyone.”', why: 'It’s honest, and it protects both of you.' },
    { moment: 'They don’t want help', say: 'You don’t have to decide today. If you ever want to go to the Rice Counseling Center, I’ll come with you.', avoid: 'Threats or ultimatums.', why: 'An offer to go together can make the first step feel smaller.' }
  ],

  /* VIRTUAL SUPPORT GROUPS */
  virtualGroups: [
    { name: 'College student and early adult group', from: 'Eating Recovery Center', text: 'A weekly group for college students and early adults looking for eating disorder recovery support.', links: [['See the college group', 'https://eatingrecoverycenter.com/support-groups/college-student-early-adult'], ['All ERC groups', 'https://www.eatingrecoverycenter.com/support-groups/']] },
    { name: 'Pro-recovery groups', from: 'National Alliance for Eating Disorders', text: 'Led by therapists, with a group every day of the week. There are also LGBTQ+, BIPOC and larger-bodied groups, and one for friends and family.', links: [['See Alliance groups', 'https://www.allianceforeatingdisorders.com/groups/']] },
    { name: 'Peer support groups', from: 'ANAD', text: 'Weekly groups on Zoom, led by trained volunteers with lived experience of recovery. You sign up ahead of time.', links: [['See ANAD groups', 'https://anad.org/get-help/about-our-support-groups/']] }
  ],

  /* MORE RESOURCES. The first link in each list becomes the brown button. */
  partnerResources: [
    { name: 'Rice University', text: 'Free, confidential counseling and wellbeing advising for enrolled students, plus workshops and referrals. For urgent concerns, call 713-348-3311 any time.', links: [['Make an appointment', 'https://4gwpf5yqycq.typeform.com/to/tdpPvMPF?typeform-source=wellbeing.rice.edu'], ['Wellbeing and Counseling website', 'https://wellbeing.rice.edu/']] },
    { name: 'Eating Recovery Center', text: 'Articles, podcasts, videos and online support groups.', links: [['ERC resources', 'https://www.eatingrecoverycenter.com/resources/'], ['ERC support groups', 'https://www.eatingrecoverycenter.com/support-groups/']] },
    { name: 'Monte Nido', text: 'Recovery worksheets, reflection prompts, mindfulness activities, reading lists and more.', links: [['Monte Nido resources', 'https://www.montenido.com/alumni/resources']] },
    { name: 'National Eating Disorders Association (NEDA)', text: 'Guides for students and loved ones, a screening tool, a treatment finder and free or low-cost support.', links: [['NEDA resource center', 'https://www.nationaleatingdisorders.org/resource-center/'], ['NEDA screening tool', 'https://www.nationaleatingdisorders.org/screening-tool/']] },
    { name: 'Houston Eating Disorders Specialists (HEDS)', text: 'Find a Houston therapist, dietitian, psychiatrist or physician who specializes in eating disorders.', links: [['HEDS provider directory', 'https://www.houstoneds.org/treatment-providers/']] }
  ],

  /* BOOKS. Add url: 'https://...' to a book to link it. */
  books: [
    { title: '8 Keys to Recovery from an Eating Disorder', author: 'Carolyn Costin and Gwen Schubert Grabb', why: 'Practical steps for recovery, from two therapists who have been through it.' },
    { title: 'Life Without Ed', author: 'Jenni Schaefer with Thom Rutledge', why: 'A personal story about separating yourself from the eating disorder.' },
    { title: 'Why Has Nobody Told Me This Before?', author: 'Dr. Julie Smith', why: 'Short, everyday tools from a psychologist for stress, low mood and self-doubt.' },
    { title: 'More Than a Body', author: 'Lexie Kite and Lindsay Kite', why: 'A different way to think about body image: your body is more than how it looks.' },
    { title: 'The Body Is Not an Apology', author: 'Sonya Renee Taylor', why: 'On self-love, and how culture shapes the way we see bodies.' },
    { title: 'Self-Compassion', author: 'Kristin Neff', why: 'How to treat yourself with the kindness you’d give a friend.' },
    { title: 'Intuitive Eating', author: 'Evelyn Tribole and Elyse Resch', why: 'Making peace with food. Best for later in recovery, with your care team’s okay.' },
    { title: 'Loving Someone with an Eating Disorder', author: 'Dana Harron', why: 'For partners, with ideas that can help other loved ones too.' }
  ],

  /* HOME PAGE MENU: "What brings you here?" */
  paths: [
    { id: 'food', label: 'Food or eating feels hard', text: 'You don’t need a diagnosis, and you don’t need to be “sick enough,” to ask for help. The Rice Counseling Center is a good place to start.', links: [['Start with Rice Counseling Center', '#care'], ['Read about eating disorders', '#education']] },
    { id: 'body', label: 'I’m struggling with body image', text: 'Feeling at war with your body is exhausting, and it is something people can help with. A counselor is a good place to start, even if you can’t quite name what’s wrong.', links: [['See counseling options', '#find-care'], ['See upcoming talks', '#schedule']] },
    { id: 'move', label: 'Exercise has stopped feeling like a choice', text: 'When rest brings guilt or fear, that deserves care too. A doctor who knows eating disorders can help you sort it out safely.', links: [['Find a specialist', '#find-care'], ['Know the early signs', '#education']] },
    { id: 'recovery', label: 'I’m in recovery and want community', text: 'That’s who our group is for. Meetings are private, open to any Rice student, and you can share as much or as little as you like.', links: [['About the support group', '#support-group'], ['See the schedule', '#schedule'], ['Get news by email', '#newsletter']] },
    { id: 'friend', label: 'I’m worried about a friend', text: 'You noticed, and that matters. You don’t have to fix it or find perfect words. We have suggestions for what to say and where to point them.', links: [['How to support a friend', '#friend'], ['Places to send them', '#find-care']] },
    { id: 'afford', label: 'I can’t always afford enough food', text: 'Not having steady access to food can shape how eating feels, and it’s nothing to be ashamed of. The Pantry at Rice is there for students, and care can be free or low cost.', links: [['Food insecurity and eating disorders', '#food-insecurity'], ['The Pantry at Rice', 'https://success.rice.edu/accessibility-resources/pantry'], ['Help paying for care', '#paying']] },
    { id: 'unsure', label: 'I’m not sure yet', text: 'You can just look around. If something you read sounds familiar, telling one person you trust is a real step.', links: [['Browse educational resources', '#education'], ['Meet the people behind Restore', '#about']] },
    { id: 'now', label: 'I need help right now', text: 'Call or text 988, any hour. Rice counselors also answer all day and night at 713-348-3311. If someone is in immediate danger, call 911, or 713-348-6000 on campus.', links: [['All crisis lines', '#crisis']] }
  ]
};
