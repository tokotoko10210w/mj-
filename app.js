'use strict';

const grigolPortrait = 'https://georgianencyclopedia.ge/img/grigol_xanzteli%2C_s3269%2C_krebuli%2C302v.jpg';

// შვიდი მთავარი პლანეტა — თითოეული რეალური მზის სისტემის პლანეტაა და ერთ პერსონაჟს წარმოადგენს.
// პერსონაჟები პლანეტებზე განაწილებულია ტექსტში პირველი მოხსენიების მიხედვით; აშოტის მთავარი შეხვედრა VII თავშია.
const planets = [
  {
    id:'saba', number:1, orbit:1, realPlanet:'მერკური', angle:300, name:'საბა იშხნელი (საბან)', short:'საბა', color:'#9da2a8', texture:'mercury',
    type:'პლანეტა 01 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — თავი III; იშხნის მოღვაწეობა — XV', place:'თავი III — გრიგოლთან ერთად ქართლიდან წასვლა; თავი XV — იშხანი', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-3/', chapterLinkLabel:'თავი III — საბას პირველი გამოჩენა', connection:'გრიგოლის დედისდისწული და პირველი თანამოღვაწე',
    subtitle:'იშხნის მეორედ აღმშენებელი და მისი ეპისკოპოსი',
    description:'საბა, რომელსაც ტექსტში საბანიც ეწოდება, გრიგოლის დედისდისწულია. იგი იმ სამ ახლო თანამოღვაწეს შორისაა, რომლებიც გრიგოლს ქართლიდან წასვლისას შეუერთდნენ. გიორგი მერჩულე მას იშხნის მეორედ მაშენებელსა და იშხნის ეპისკოპოსს უწოდებს.',
    story:'საბა გრიგოლთან ერთად ოპიზაში მიდის და მონაზვნურ ცხოვრებას იწყებს. მოგვიანებით იგი იშხნის მიტოვებულ საყდარს განაახლებს და იქ ეპისკოპოსად მსახურობს. XV თავში გრიგოლი საბას შესახებ აშოტ კურაპალატს ესაუბრება; საბას მეფესთან ურთიერთობა აჩვენებს, რომ იგი სულიერ მოვალეობას საერო პატივზე მაღლა აყენებს.',
    relations:'გრიგოლთან აკავშირებს ნათესაობა, რწმენა და საერთო სამონასტრო ღვაწლი. თეოდორესა და ქრისტეფორესთან ერთად იგი პირველი თანამოღვაწეების ოთხეულს ქმნის.'
  },
  {
    id:'theodore', number:2, orbit:2, realPlanet:'ვენერა', angle:350, name:'თეოდორე', short:'თეოდორე', color:'#d9b477', texture:'venus',
    type:'პლანეტა 02 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — თავი III; ახალი სავანეები — XI, XVIII', place:'თავი III — ოპიზა; თავები XI–XII და XVIII — აფხაზეთი და ნეძვი', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-3/', chapterLinkLabel:'თავი III — თეოდორეს პირველი გამოჩენა', connection:'გრიგოლის პირველი თანამოღვაწე და მონასტერთა აღმაშენებელი',
    subtitle:'ნეძვის მონასტრის აღმაშენებელი',
    description:'თეოდორე გრიგოლის ერთ-ერთი პირველი თანამოღვაწეა. იგი საბასა და ქრისტეფორესთან ერთად ტოვებს ქართლს და გრიგოლთან ერთად ოპიზაში მიდის. ტექსტი მას ნეძვის აღმაშენებლად და მამად მოიხსენიებს.',
    story:'მოგვიანებით თეოდორე და ქრისტეფორე მონასტრის აშენების სურვილით აფხაზეთისკენ მიემართებიან. გზად ისინი მირიან აზნაურის ვაჟს, არსენს, იბარებენ მოწაფედ. გრიგოლი მათ პოულობს და მხარს უჭერს. არსენისა და ეფრემის აღზრდის შემდეგ, XVIII თავში, თეოდორე და ქრისტეფორე ნეძვისა და კვირიკეწმინდის მონასტრების აღმშენებლობას აგრძელებენ.',
    relations:'თეოდორე გრიგოლის თანამოღვაწე და ქრისტეფორეს სულიერი თანამგზავრია. გრიგოლი მათ ანდობს არსენისა და ეფრემის აღზრდას და შემდეგ ახალი სავანეების დაფუძნებაში ეხმარება.'
  },
  {
    id:'christopher', number:3, orbit:3, realPlanet:'დედამიწა', angle:42, name:'ქრისტეფორე', short:'ქრისტეფორე', color:'#5da9d8', texture:'earth',
    type:'პლანეტა 03 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — თავი III; ახალი სავანეები — XI, XVIII', place:'თავი III — ოპიზა; თავები XI–XII და XVIII — კვირიკეწმინდა', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-3/', chapterLinkLabel:'თავი III — ქრისტეფორეს პირველი გამოჩენა', connection:'გრიგოლის პირველი თანამოღვაწე და მონასტერთა აღმაშენებელი',
    subtitle:'კვირიკეწმინდის სავანის აღმაშენებელი',
    description:'ქრისტეფორე გრიგოლის პირველი თანამოღვაწეების წრეს ეკუთვნის. საბასა და თეოდორესთან ერთად იგი გრიგოლს ქართლიდან წასვლისას უერთდება. ტექსტი მას კვირიკეწმინდის აღმაშენებლად და მამად მოიხსენიებს.',
    story:'თეოდორესთან ერთად ქრისტეფორე აფხაზეთში მიემგზავრება მონასტრის ასაშენებლად. გზად ისინი არსენს იბარებენ მოწაფედ, მოგვიანებით კი გრიგოლთან ერთად ეფრემის აღზრდაშიც მონაწილეობენ. XVIII თავში მათი ერთობლივი აღმშენებლობა ნეძვსა და კვირიკეწმინდას უკავშირდება.',
    relations:'ქრისტეფორე გრიგოლის სულიერი შვილი და თანამოღვაწეა. თეოდორესთან მისი მეგობრობა და საერთო შრომა ნაწარმოებში სამონასტრო მოძრაობის გავრცელებას წარმოაჩენს.'
  },
  {
    id:'huedios', number:4, orbit:4, realPlanet:'მარსი', angle:96, name:'ხუედიოსი', short:'ხუედიოსი', color:'#d4774e', texture:'mars',
    type:'პლანეტა 04 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — თავი IV; აღსასრული — თავი V', place:'თავები IV–V — ხანძთის უდაბნო და გამოქვაბული', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-4/', chapterLinkLabel:'თავი IV — ხუედიოსის პირველი გამოჩენა', connection:'ხანძთაში გრიგოლის მოსვლამდე განმარტოებული ბერი',
    subtitle:'მოხუცი მეუდაბნოე, რომელმაც გრიგოლის მისია წინასწარ იხილა',
    description:'ხუედიოსი ხანძთაში განმარტოებით მცხოვრები მოხუცი, მართალი და წმინდა ბერია. მას ხილვით ეუწყება, რომ ამ ადგილას გრიგოლი ეკლესიას ააშენებს. გრიგოლის მისვლისას ხუედიოსი მას სთხოვს კურთხევას და სულიერ წინამძღოლად აღიარებს.',
    story:'ხუედიოსი გრიგოლს ხანძთის ადგილის შესახებ ესაუბრება და მის მომავალ სამწყსო მსახურებას წინასწარმეტყველურად ახსენებს. გრიგოლის ძმებთან დაბრუნების შემდეგ ხუედიოსი მათაც იღებს, თუმცა თავისი განმარტოების აღთქმის ერთგული რჩება და ახლომდებარე გამოქვაბულში გადადის. V თავში მისი გარდაცვალება და დაკრძალვაა მოთხრობილი.',
    relations:'ხუედიოსი გრიგოლის წინამორბედი მეუდაბნოეა ხანძთაში. მისი ხილვა და კურთხევა მონასტრის დაარსების სულიერ დასაწყისს უკავშირდება.'
  },
  {
    id:'ashot', number:5, orbit:5, realPlanet:'იუპიტერი', angle:150, name:'აშოტ კურაპალატი', short:'აშოტი', color:'#c89a70', texture:'jupiter',
    type:'პლანეტა 05 · მთავარი პერსონაჟი', era:'პირველი მოხსენიება — თავი V; გრიგოლთან შეხვედრა — VII; მხილება — XXI', place:'თავი V — პირველი მოხსენიება; თავი VII — შეხვედრა გრიგოლთან; თავი XXI — მხილება', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-5/', chapterLinkLabel:'თავი V — აშოტის პირველი მოხსენიება', extraChapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-7/', extraChapterLinkLabel:'თავი VII — აშოტისა და გრიგოლის შეხვედრა', connection:'ტაო-კლარჯეთის მმართველი და მონასტრების მფარველი',
    subtitle:'ხელისუფალი, რომელმაც გრიგოლის სამონასტრო საქმიანობას მხარი დაუჭირა',
    description:'აშოტ კურაპალატი ტაო-კლარჯეთის ძლიერი მმართველია. მისი სახელი პირველად V თავის ბოლოს არის მოხსენიებული, როგორც იმ მხარის მმართველისა და გრიგოლის მოღვაწეობის დროინდელი ხელისუფლისა. VII თავში აშოტი უკვე უშუალოდ მოქმედებს: გაბრიელისგან გრიგოლის შესახებ შეიტყობს, იწვევს, პატივით ხვდება და მის სამონასტრო საქმიანობას ეხმარება.',
    story:'გრიგოლისგან ხანძთის ბუნებრივი პირობებისა და მიწის სიმწირის შესახებ რომ შეიტყობს, აშოტი მონასტერს საჭირო მიწებს სწირავს, მათ შორის შატბერდის ადგილს. მის ვაჟებსაც შეაქვთ წვლილი. მოგვიანებით, XXI თავში, გრიგოლი აშოტს ზნეობრივ შეცდომას პირისპირ ამხელს. ეპიზოდი აჩვენებს, რომ სულიერი სიმართლე მმართველის ძალაუფლებაზე მაღლა დგას.',
    relations:'აშოტი გრიგოლის საერო მფარველია, თუმცა მათი ურთიერთობა მხოლოდ მფარველობით არ შემოიფარგლება: გრიგოლი საჭიროებისას მეფესაც ამხელს და მისგან სინანულს მოითხოვს.'
  },
  {
    id:'gabriel', number:6, orbit:6, realPlanet:'სატურნი', angle:205, name:'გაბრიელ დაფანჩული', short:'გაბრიელი', color:'#d8bf8b', texture:'saturn',
    type:'პლანეტა 06 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — თავი VI; აშოტთან შუამდგომლობა — VII', place:'თავები VI–VII — გაბრიელის ოჯახი და აშოტის კარი', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-6/', chapterLinkLabel:'თავი VI — გაბრიელ დაფანჩულის პირველი გამოჩენა', connection:'აშოტის კარის დიდებული აზნაური და გრიგოლის ქველმოქმედი შემწე',
    subtitle:'დიდებული აზნაური, რომელმაც ხანძთის აღმშენებლობას მატერიალურად შეუწყო ხელი',
    description:'გაბრიელ დაფანჩული აშოტ კურაპალატის კარზე გავლენიანი დიდებული აზნაურია. მერჩულე მას სიმდიდრით, სიბრძნით, გამბედაობითა და კეთილმორწმუნეობით გამორჩეულ პირად აღწერს. მისი ოჯახი გრიგოლის მონასტერს მატერიალურად და სულიერად ეხმარება.',
    story:'როდესაც გრიგოლი გაბრიელის სახლს სტუმრობს, მას შინ არ ხვდება; მის ნაცვლად გრიგოლს მეუღლე მარიამი პატივით იღებს და დახმარებას ჰპირდება. შემდეგ გაბრიელი თავადაც იწვევს გრიგოლს, შვილებთან ერთად კურთხევას სთხოვს და მასთან ურთიერთდახმარების პირობას დებს. გრიგოლის თხოვნით აშენდება გუნათლის ვანის დედათა სავანე. გაბრიელი აგზავნის კირითხუროებსა და მასალას ხანძთის ქვითკირის ეკლესიის ასაშენებლად.',
    relations:'გაბრიელი გრიგოლის მნიშვნელოვანი საერო შემწეა. იგი აერთიანებს მატერიალურ ქველმოქმედებასა და სულიერი მსახურების პატივისცემას; VII თავში სწორედ გაბრიელი აცნობს აშოტს გრიგოლის ღირსებებს.'
  },
  {
    id:'febronia', number:7, orbit:7, realPlanet:'ურანი', angle:260, name:'დედა ფებრონია', short:'ფებრონია', color:'#a8dce2', texture:'uranus',
    type:'პლანეტა 07 · მთავარი პერსონაჟი', era:'პირველი გამოჩენა — თავი VIII; მნიშვნელოვანი ეპიზოდები — XVII, XXI', place:'თავი VIII — მერეს სავანე და ზენონი; თავები XVII და XXI — გრიგოლის დედა და აშოტის მხილება', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-8/', chapterLinkLabel:'თავი VIII — დედა ფებრონიას პირველი გამოჩენა', connection:'მერეში დამკვიდრებული მონაზონი და გრიგოლის სულიერი მეგობარი',
    subtitle:'მერეს დედათა სავანის წინამძღვარი და ზნეობრივი ავტორიტეტი',
    description:'დედა ფებრონია სამცხიდან მოდის და მერეში მკვიდრდება. თხზულება მას სასწაულებით შემკულ, სულიერად გამორჩეულ დედად წარმოგვიდგენს. იგი გრიგოლთან საღვთო სიყვარულით შეკავშირებული, ერთაზროვნი მეგობარი და თანამოაზრეა.',
    story:'ფებრონია ზენონის ამბავში გრიგოლთან შუამავლობს, ხოლო XVII თავში გრიგოლის მოხუც დედას მერეში მზრუნველობით იღებს. XXI თავში, როდესაც აშოტი ქალის დაბრუნებას მოითხოვს, ფებრონია მის მოთხოვნას არ ემორჩილება და ზნეობრივ სიმართლეს იცავს. ეს ეპიზოდები მის სიმტკიცესა და თანაგრძნობას წარმოაჩენს.',
    relations:'ფებრონია გრიგოლის სულიერი მეგობარია. მერეს სავანე თხზულებაში ქალთა სამონასტრო ცხოვრების, მზრუნველობისა და ზნეობრივი სიმტკიცის მნიშვნელოვან კერად გვევლინება.'
  }
];

// გვერდითი პერსონაჟები დამოუკიდებელი პროფილებია; არცერთი მათგანი პლანეტას ან სხვა პერსონაჟს თანამგზავრად არ არის მიბმული.
// სია დალაგებულია თხზულებაში პირველი გამოჩენის თავების მიხედვით.
const sideCharacters = [
  {id:'nerse',seq:1,name:'ნერსე ერისთავი',short:'ნერსე',chapter:'თავი II',era:'გრიგოლის სიყრმე',place:'თავი II — ქართლი',connection:'იმ კარის მმართველი, სადაც გრიგოლი იზრდებოდა',subtitle:'ქართლის ერისთავი',description:'ნერსე ერისთავი ის მმართველია, რომლის კარზეც გრიგოლმა ბავშვობა გაატარა. ამ გარემოში მომავალმა ხანძთელმა მიიღო განათლება და სულიერი აღზრდა.',story:'თხზულების დასაწყისში ავტორი გრიგოლის სიყრმეს ნერსეს კარს უკავშირებს. ნერსეს ოჯახური გარემო გრიგოლის ჩამოყალიბების ადრეული ეტაპის ნაწილია.',relations:'ნერსეს მეუღლე გრიგოლის მამიდა იყო და მას შვილივით ზრდიდა. ნერსეს კარი გრიგოლის სულიერი გზის საწყისი გარემოა.'},
  {id:'queen-aunt',seq:2,name:'დედოფალი — გრიგოლის მამიდა',short:'დედოფალი',chapter:'თავი II',era:'გრიგოლის სიყრმე',place:'თავი II — ნერსეს კარი',connection:'გრიგოლის მამიდა და აღმზრდელი',subtitle:'ქალი, რომელმაც გრიგოლი შვილივით გაზარდა',description:'გრიგოლის მამიდა, რომელიც ნერსე ერისთავის მეუღლე და დედოფალი იყო, მომავალ წმინდა მამას ბავშვობაში შვილივით ზრდიდა.',story:'თხზულების მიხედვით, გრიგოლი ნერსეს კარზე მამიდის მზრუნველობით იზრდებოდა. ეს მისი ბავშვობისა და ადრეული აღზრდის მნიშვნელოვანი გარემოა.',relations:'იგი გრიგოლთან ოჯახური კავშირით არის დაკავშირებული და მის ბავშვობის სულიერ აღზრდაში მონაწილეობს.'},
  {id:'grigol-mother',seq:3,name:'გრიგოლის დედა',short:'დედა',chapter:'თავი III; კვლავ XXIX',era:'გრიგოლის სიყრმე და შემდგომი წლები',place:'თავები III და XXIX — მერე',connection:'გრიგოლის დედა',subtitle:'დედა, რომელიც შვილს სიბერეში კვლავ ხვდება',description:'გრიგოლის დედა ნახსენებია მისი მღვდლად კურთხევის გადაწყვეტილების ეპიზოდში. მრავალი წლის შემდეგ, სიბერეში, იგი მერეს მონასტერში ჩადის ფებრონიასთან.',story:'XXIX თავში გრიგოლი დედას მერეში ხვდება, პატივით იღებს და მის სულიერ-ხორციელ პატრონობას აღუთქვამს. დედა მშვიდობით აღესრულება.',relations:'მისი ამბავი ფებრონიას მონასტერს უკავშირდება, რადგან სწორედ ფებრონია ზრუნავს მოხუც დედაზე გრიგოლის დაბრუნებამდე.'},
  {id:'abba-giorgi',seq:4,name:'ამბა გიორგი',short:'ამბა გიორგი',chapter:'თავი V',era:'გრიგოლის კლარჯეთში ჩასვლა',place:'თავი V — ოპიზა',connection:'ოპიზის მონასტრის წინამძღვარი',subtitle:'წინამძღვარი, რომელმაც გრიგოლი და მისი თანამოღვაწეები მიიღო',description:'ამბა გიორგი ოპიზის მონასტრის წინამძღვარია. იგი საღმრთო ცნობით ხვდება გრიგოლისა და მისი სამი თანამოღვაწის ღირსებას და სიხარულით იღებს მათ.',story:'გრიგოლი და მისი თანამოღვაწეები ოპიზაში ორ წელს რჩებიან. ამბა გიორგი მათ მონასტერში ცხოვრების საშუალებას აძლევს და შემდეგ ხანძთისკენ მიმავალ გზაზე კურთხევით უშვებს.',relations:'მისი მხარდაჭერა გრიგოლისა და პირველი თანამოღვაწეების კლარჯეთში დამკვიდრების საწყისი ეტაპია.'},
  {id:'mariam',seq:5,name:'მარიამი',short:'მარიამი',chapter:'თავი IX',era:'ხანძთის მშენებლობის პერიოდი',place:'თავი IX — გაბრიელ დაფანჩულის ოჯახი',connection:'გაბრიელის მეუღლე და მონასტრის შემწე',subtitle:'გაბრიელის ღვთისმოსავი მეუღლე',description:'მარიამი გაბრიელ დაფანჩულის მეუღლეა. როდესაც გრიგოლი მათ სახლში მიდის, მარიამი მას პატივით ისტუმრებს და მონასტრის დახმარებას აღუთქვამს.',story:'მარიამი გრიგოლს მსახურებს გააყოლებს მონასტრის გზის სასწავლად და ოჯახისთვის ლოცვას სთხოვს. მისი სტუმართმოყვარეობა ოჯახის შემდგომი შემწეობის დასაწყისია.',relations:'მარიამი გრიგოლის მიმართ პატივისცემითა და მზრუნველობით გამოირჩევა. იგი გაბრიელის ოჯახურ გარემოს წარმოადგენს.'},
  {id:'patrik',seq:6,name:'პატრიკი',short:'პატრიკი',chapter:'თავი IX',era:'გაბრიელის ოჯახური ეპიზოდი',place:'თავი IX — ტაო-კლარჯეთი',connection:'გაბრიელ დაფანჩულის ვაჟი',subtitle:'დაფანჩულთა ოჯახის ერთ-ერთი შვილი',description:'პატრიკი გაბრიელ დაფანჩულის ოთხი ვაჟიდან ერთ-ერთია. მამამისს იგი გრიგოლთან მიჰყავს, რათა წმინდა მამამ დალოცოს.',story:'პატრიკი თხზულებაში გაბრიელის ოჯახის კურთხევის ეპიზოდში იხსენიება. მისი მოხსენიება აჩვენებს, რომ გრიგოლთან ურთიერთობა მხოლოდ თავად გაბრიელს არ აკავშირებდა.',relations:'იგი გაბრიელისა და მარიამის ოჯახს ეკუთვნის; სხვა ვაჟებთან ერთად წარმოადგენს იმ ოჯახურ წრეს, რომელიც ხანძთას ეხმარება.'},
  {id:'guaram-dapanchuli',seq:7,name:'გუარამი — გაბრიელის ძე',short:'გუარამი',chapter:'თავი IX',era:'გაბრიელის ოჯახური ეპიზოდი',place:'თავი IX — ტაო-კლარჯეთი',connection:'გაბრიელ დაფანჩულის ვაჟი',subtitle:'დაფანჩულთა ოჯახის ერთ-ერთი შვილი',description:'გუარამი გაბრიელ დაფანჩულის ოთხი ვაჟიდან ერთ-ერთია. იგი მამასთან და ძმებთან ერთად ჩნდება იმ ეპიზოდში, როდესაც გაბრიელი გრიგოლს ოჯახის წევრებს აცნობს.',story:'გაბრიელი გრიგოლს თავის ოთხ ვაჟს აკურთხებინებს. ეს ეპიზოდი სულიერი მოძღვრისა და საერო ოჯახის თანამშრომლობას წარმოაჩენს.',relations:'გუარამი გაბრიელისა და მარიამის ოჯახს ეკუთვნის და ტექსტში ერთ კონკრეტულ ოჯახურ ეპიზოდშია მოხსენიებული.'},
  {id:'arshusha',seq:8,name:'არშუშა',short:'არშუშა',chapter:'თავი IX',era:'გაბრიელის ოჯახური ეპიზოდი',place:'თავი IX — ტაო-კლარჯეთი',connection:'გაბრიელ დაფანჩულის ვაჟი',subtitle:'დაფანჩულთა ოჯახის ერთ-ერთი შვილი',description:'არშუშა გაბრიელ დაფანჩულის ოთხი ვაჟიდან ერთ-ერთია. იგი მამასთან და ძმებთან ერთად გრიგოლის წინაშე წარდგება კურთხევის მისაღებად.',story:'მისი მოხსენიება გაბრიელის ოჯახის ეპიზოდში ხდება, სადაც ოჯახის წევრები გრიგოლის სულიერ ავტორიტეტს აღიარებენ.',relations:'არშუშა გაბრიელისა და მარიამის შვილია; მისი პერსონაჟი ოჯახური კავშირით უკავშირდება მონასტრის საერო შემწეებს.'},
  {id:'abulasat',seq:9,name:'აბულასათი',short:'აბულასათი',chapter:'თავი IX',era:'გაბრიელის ოჯახური ეპიზოდი',place:'თავი IX — ტაო-კლარჯეთი',connection:'გაბრიელ დაფანჩულის ვაჟი',subtitle:'დაფანჩულთა ოჯახის ერთ-ერთი შვილი',description:'აბულასათი გაბრიელ დაფანჩულის ოთხი ვაჟიდან ერთ-ერთია. მამამისს იგი სხვა ძმებთან ერთად გრიგოლთან მიჰყავს კურთხევის მისაღებად.',story:'აბულასათი თხზულებაში გაბრიელის ოჯახის წევრად იხსენიება. ეს ეპიზოდი ოჯახისა და მონასტრის სულიერ ურთიერთობას უსვამს ხაზს.',relations:'იგი გაბრიელ დაფანჩულის ოჯახს ეკუთვნის და ამ ოჯახის მიერ გრიგოლისა და ხანძთის მხარდაჭერის ნაწილია.'},
  {id:'adarnase',seq:10,name:'ადარნერსე',short:'ადარნერსე',chapter:'თავი XI; XLVI',era:'აშოტის შთამომავლების ამბავი',place:'თავები XI და XLVI',connection:'აშოტ კურაპალატის უფროსი ძე',subtitle:'უფლისწული, რომლის ოჯახური ამბავი გვიანაც გრძელდება',description:'ადარნერსე აშოტ კურაპალატის უფროსი ძეა. მამის გარდაცვალების შემდეგ ძმებთან ერთად განაგრძობს მმართველობას; მოგვიანებით მისი ოჯახური გადაწყვეტილება თხზულების ცალკე ეპიზოდის საგანი ხდება.',story:'ადარნერსე უსამართლოდ განიშორებს მეუღლეს, ბევრეულს, რის შემდეგაც გრიგოლი მას ამხელს. მოგვიანებით იგი სინანულს გამოთქვამს და ყოფილი მეუღლისგან შენდობას ითხოვს.',relations:'მისი მეუღლე ბევრეული მონაზვნობაში ანასტასიას სახელს იღებს. მისი ამბავი ფებრონიასა და გრიგოლის ზნეობრივ მხილებასაც უკავშირდება.'},
  {id:'bagrat',seq:11,name:'ბაგრატ კურაპალატი',short:'ბაგრატი',chapter:'თავი XI; XXIV–XXVI',era:'აშოტის შემდეგი მმართველობა',place:'თავები XI, XXIV–XXVI',connection:'აშოტის შუათანა ძე და მემკვიდრე',subtitle:'ხელმწიფე, რომელიც შატბერდისა და იშხნის აღდგენას ეხმარება',description:'ბაგრატი აშოტ კურაპალატის შუათანა ძეა. მამის გარდაცვალების შემდეგ კურაპალატობას იღებს და გრიგოლის სამონასტრო საქმიანობას მხარს უჭერს.',story:'ბაგრატი გრიგოლს შატბერდის ასაშენებლად საჭირო მიწებსა და სახსრებს აძლევს. იგი საბა იშხნელის მხილებასაც თავმდაბლად იღებს და იშხნის აღდგენას ხელს უწყობს.',relations:'ბაგრატის მმართველობა აგრძელებს აშოტის მიერ დაწყებულ მონასტრების მფარველობას. გრიგოლსა და საბასთან ურთიერთობა მის საეკლესიო პასუხისმგებლობას აჩვენებს.'},
  {id:'guaram-mamphali',seq:12,name:'გუარამ მამფალი',short:'გუარამ მამფალი',chapter:'თავი XI; XXXV–XXXVI',era:'აშოტის შთამომავლების ამბავი და ჯავახეთის კრება',place:'თავი XI; თავები XXXV–XXXVI',connection:'აშოტის უმცროსი ძე',subtitle:'მთავარი, რომელიც არსენის კათალიკოსად დადგენის საკითხზე კრებას იწვევს',description:'გუარამ მამფალი აშოტ კურაპალატის უმცროსი ძეა. იგი ჯავახეთის კრების მოწვევაში მონაწილეობს, რადგან არსენის კათალიკოსად დადგენის კანონიერება სადავო ხდება.',story:'თავდაპირველად გუარამი გრიგოლს მკაცრად ეკამათება, მაგრამ წმინდა მამის მხილების შემდეგ სინანულს გამოთქვამს და შენდობას ითხოვს.',relations:'მისი ამბავი არსენისა და ეფრემის საეკლესიო ცხოვრებას უკავშირდება; გრიგოლის გავლენა გუარამის გადაწყვეტილებას ცვლის.'},
  {id:'etvifane',seq:13,name:'ეტვიფანე',short:'ეტვიფანე',chapter:'თავი XII; LXXII',era:'ხანძთის საძმოს გაფართოება',place:'თავი XII — ხანძთა',connection:'ქართლიდან მოსული ბერი და გრიგოლის თანამოღვაწე',subtitle:'ხანძთის საძმოს წევრი',description:'ეტვიფანე ქართლიდან ხანძთაში მოსული ბერია. იგი მონასტრის საძმოს უერთდება და გვიანდელ ეპიზოდებშიც ხანძთის ძმების სახელით მოქმედებს.',story:'LXXII თავში ეტვიფანე ზენონთან ერთად გრიგოლს შატბერდიდან ხანძთაში დაბრუნებას სთხოვს და უხსნის, რომ ხანძთა მისი შრომის პირველი ნაყოფია.',relations:'იგი ხანძთის საძმოს ნაწილია და გრიგოლის მონასტერთა ერთიანობის იდეას გამოხატავს.'},
  {id:'matoi',seq:14,name:'მღვდელი მატოი',short:'მატოი',chapter:'თავი XII',era:'ხანძთის საძმოს გაფართოება',place:'თავი XII — ხანძთა',connection:'ქართლიდან მოსული მღვდელი',subtitle:'გრიგოლის ძველი მეგობარი',description:'მატოი ქართლიდან მოსული მღვდელია, რომელიც ეტვიფანესთან ერთად ხანძთის საძმოს უერთდება. თხზულება მას გრიგოლის ძველ მეგობრად მოიხსენიებს.',story:'მისი მოსვლა აჩვენებს, რომ ხანძთის მონასტერი სხვადასხვა მხარიდან იზიდავდა თანამოღვაწეებს.',relations:'მატოი გრიგოლის ადრეული მეგობარია და ხანძთის სულიერი საზოგადოების ნაწილია.'},
  {id:'zenon',seq:15,name:'ზენონი',short:'ზენონი',chapter:'თავი XII; LXXII, LXXIV',era:'მოწაფეობისა და გვიანდელი ეპიზოდები',place:'თავი XII — მერე და ხანძთა',connection:'გრიგოლის უახლოესი მოწაფე; ფებრონიას ნათესავი',subtitle:'ახალგაზრდა, რომელმაც შურისძიებაზე უარი თქვა და მონაზვნობა აირჩია',description:'ზენონი სამცხის წარჩინებული ოჯახის შვილია. მას მონაზვნობა სურს; როდესაც დასთან დაკავშირებული ამბის გამო შურისძიების შესაძლებლობა უჩნდება, იგი ფიქრობს, რომ მკვლელობა სულისათვის დაბრკოლება იქნებოდა, და ბერობას ირჩევს.',story:'ფებრონია ზენონს გრიგოლთან მიიყვანს. იგი ხანძთაში რჩება და სიცოცხლის ბოლომდე გრიგოლის ერთგულ მოწაფედ ითვლება.',relations:'ზენონი გრიგოლის ერთ-ერთი უახლოესი სულიერი შვილია. ფებრონია მისი ხანძთაში მოხვედრის შუამავალია; მოგვიანებით იგი გრიგოლთან ერთადაც ჩნდება.'},
  {id:'mirian',seq:16,name:'მირიან აზნაური',short:'მირიანი',chapter:'თავი XIX',era:'არსენის ბავშვობის ამბავი',place:'თავი XIX — სამცხე',connection:'არსენის მამა',subtitle:'დიდებული აზნაური, რომელმაც შვილი გრიგოლის მოწაფეებს მიაბარა',description:'მირიან აზნაური სამცხის დიდებულია და არსენის მამა. თევდორე და ქრისტეფორე გზად მის ოჯახს სტუმრობენ და მის შვილს მონაზვნური აღზრდისთვის იბარებენ.',story:'მირიანი თანხმდება, რომ მისი უმცროსი ძე არსენი გრიგოლის მოწაფე გახდეს. ამ გადაწყვეტილებით იწყება არსენის სულიერი აღზრდის გზა.',relations:'მირიანი არსენის მამაა; მისი მეუღლე კრავთან ერთად იღებს გადაწყვეტილებას შვილის მონასტერში გაშვების შესახებ.'},
  {id:'arseni',seq:17,name:'არსენი',short:'არსენი',chapter:'თავი XIX; XXIII, XLII',era:'ბავშვობიდან კათალიკოსობამდე',place:'თავები XIX, XXIII და XLII',connection:'გრიგოლის აღზრდილი მოწაფე; მირიანის ძე',subtitle:'მომავალი ქართლის კათალიკოსი',description:'არსენი მირიან აზნაურის უმცროსი ძეა. იგი ბავშვობიდან გრიგოლის სულიერ წრეს უერთდება და თევდორესა და ქრისტეფორეს მეთვალყურეობით იზრდება.',story:'არსენი მოგვიანებით ქართლის კათალიკოსი ხდება. მისი დადგენის კანონიერება ჯავახეთის კრებაზე განხილვის საგანი ხდება, სადაც გრიგოლი მის არჩევას ღვთის ნებად მიიჩნევს.',relations:'არსენი ეფრემის სულიერი ძმაა. მისი აღზრდა გრიგოლის მოწაფეების მიერ ქართული ეკლესიის მომავალი თაობის ჩამოყალიბებას აჩვენებს.'},
  {id:'demetre',seq:18,name:'დემეტრე აფხაზთა მეფე',short:'დემეტრე',chapter:'თავი XIX–XXII',era:'უბის მონასტრის დაარსება',place:'თავები XIX–XXII — აფხაზეთი',connection:'გრიგოლის სამონასტრო წამოწყების საერო მფარველი',subtitle:'აფხაზთა მეფე, რომელმაც გრიგოლი და მისი ძმები მიიღო',description:'დემეტრე აფხაზთა მეფეა. იგი პატივით იღებს თევდორესა და ქრისტეფორეს, შემდეგ კი გრიგოლსაც მასპინძლობს და მათ სამონასტრო საქმიანობას მხარს უჭერს.',story:'გრიგოლი დემეტრეს თხოვნით აფხაზეთში უბის მონასტერს აარსებს. მეფე ახალ სავანეს შესაწირავს უძღვნის და გრიგოლსა და მის თანამოღვაწეებს დახმარებას უწევს.',relations:'დემეტრესთან ურთიერთობა აჩვენებს, რომ გრიგოლის სულიერი გავლენა ტაო-კლარჯეთის ფარგლებს სცდება.'},
  {id:'efrem',seq:19,name:'ეფრემი',short:'ეფრემი',chapter:'თავი XX; XXIII, XLIV',era:'მოწაფეობიდან აწყურის ეპისკოპოსობამდე',place:'თავები XX, XXIII და XLIV',connection:'გრიგოლის აღზრდილი მოწაფე',subtitle:'აწყურის ეპისკოპოსი და ქართული ეკლესიის მნიშვნელოვანი მოღვაწე',description:'ეფრემი გრიგოლის მიერ დამოწაფებული ახალგაზრდა სასულიერო პირია. არსენთან ერთად იგი ხანძთაში იზრდება და მოგვიანებით აწყურის ეპისკოპოსი ხდება.',story:'ეფრემი ქართლში მირონის კურთხევის წესის დამკვიდრებას უკავშირდება. ჯავახეთის კრებაზე იგი თავდაპირველად არსენის კათალიკოსად დადგენას ეწინააღმდეგება, მაგრამ გრიგოლის შეგონებას ემორჩილება.',relations:'ეფრემი არსენის სულიერი ძმაა. მისი მოღვაწეობა ქართული ეკლესიის დამოუკიდებელ და ორგანიზებულ ცხოვრებას უკავშირდება.'},
  {id:'ilarion',seq:20,name:'ილარიონ იერუსალიმელი',short:'ილარიონი',chapter:'თავი XXI',era:'უბის მონასტრის მოწყობა',place:'თავი XXI — უბე',connection:'უბის მონასტრის პირველი მამასახლისი',subtitle:'იერუსალიმიდან მოსული მოხუცი ბერი',description:'ილარიონი იერუსალიმიდან მოსული სარწმუნო მოხუცი ბერია. იგი თევდორესა და ქრისტეფორეს გაჰყვა და საეკლესიო წიგნებიც ჰქონდა.',story:'გრიგოლი ილარიონს ახლად დაარსებული უბის მონასტრის მამასახლისად ადგენს და სავანეს წიგნებს უტოვებს.',relations:'ილარიონი დემეტრეს მიერ მხარდაჭერილ უბის მონასტერს უკავშირდება; მისი დანიშვნა მონასტრის წესრიგის დამყარებას ემსახურება.'},
  {id:'kravi',seq:21,name:'კრავი',short:'კრავი',chapter:'თავი XXIII',era:'არსენის ოჯახის ამბავი',place:'თავი XXIII — სამცხე',connection:'მირიან აზნაურის მეუღლე; არსენის დედა',subtitle:'ქალი, რომელმაც არსენის მონაზვნურ გზას მხარი დაუჭირა',description:'კრავი მირიან აზნაურის მეუღლე და არსენის დედაა. იგი მირიანთან ერთად თანხმდება, რომ მათი უმცროსი შვილი გრიგოლის მოწაფე გახდეს.',story:'თევდორე და ქრისტეფორე გრიგოლს უყვებიან, რომ არსენი მირიანისა და კრავის თანხმობით ჩაიბარეს. ეს ეპიზოდი არსენის მოწაფეობის დასაწყისს აზუსტებს.',relations:'კრავი მირიანისა და არსენის ოჯახურ ამბავს უკავშირდება; იგი გრიგოლის მოწაფის ბავშვობის გარემოს ნაწილია.'},
  {id:'basil',seq:22,name:'ბასილი ხანძთელი',short:'ბასილი',chapter:'თავი XXIX',era:'ხანძთის მომდევნო თაობა',place:'თავი XXIX — ხანძთა',connection:'გრიგოლის დედის მხევლის შვილი; მომავალი წინამძღვარი',subtitle:'ხანძთის მომავალი წინამძღვარი',description:'ბასილი გრიგოლის დედის მხევლის შვილია. მერჩულე აღნიშნავს, რომ გრიგოლმა დედის მხევალი დააქორწინა და ამ ოჯახში დაიბადა მომავალი წინამძღვარი ბასილი.',story:'ბასილი ხანძთის მონასტრის მომდევნო თაობას წარმოადგენს. მისი მოხსენიება გრიგოლის სულიერი საქმიანობის გაგრძელებას აჩვენებს.',relations:'ბასილი დაკავშირებულია გრიგოლის დედის მერეში ყოფნის ეპიზოდთან და ხანძთის შემდგომ წინამძღვრობასთან.'},
  {id:'mikiel',seq:23,name:'მიქაელ პარეხელი',short:'მიქაელი',chapter:'თავები XXXI–XXXII',era:'მონასტრული ქსელის გაფართოება',place:'თავები XXXI–XXXII — პარეხთა',connection:'გრიგოლის ახლო სულიერი მეგობარი',subtitle:'მეუდაბნოე, რომელმაც პარეხთა აირჩია',description:'მიქაელი მიძნაძოროს სავანიდან ხანძთაში მიდის. იგი გრიგოლის ახლო სულიერი მეგობარია და განმარტოებული ცხოვრება სურს.',story:'გრიგოლის კურთხევით მიქაელი ბერთის კლდოვან პარეხებში მკვიდრდება და იქ სულიერ მოღვაწეობას აგრძელებს.',relations:'მიქაელი გრიგოლთან მეგობრობით არის დაკავშირებული და კლარჯეთის სხვა სავანეების სულიერ ცხოვრებას წარმოაჩენს.'},
  {id:'bevreuli',seq:24,name:'ბევრეული — მონაზვნად ანასტასია',short:'ბევრეული',chapter:'თავი XLVI',era:'აშოტის ოჯახის გვიანდელი ამბავი',place:'თავი XLVI — ფერსათი',connection:'ადარნერსეს ყოფილი მეუღლე',subtitle:'დედოფალი, რომელმაც მონაზვნური ცხოვრება აირჩია',description:'ბევრეული ადარნერსეს მეუღლეა. უსამართლოდ განშორების შემდეგ იგი მონაზვნურ ცხოვრებას ირჩევს და ანასტასიას სახელს იღებს.',story:'როდესაც ადარნერსე ავად ხდება, ბევრეული მას არ წყევლის, პატიობს და მის განკურნებას სთხოვს. მისი საქციელი მიმტევებლობის მაგალითია.',relations:'ბევრეულის ამბავი ადარნერსეს, გრიგოლისა და ფებრონიას ეპიზოდებს უკავშირდება.'},
  {id:'sahak',seq:25,name:'საჰაკ ამირა',short:'საჰაკი',chapter:'თავი XLVIII',era:'ანჩის საეკლესიო დაპირისპირება',place:'თავები XLVIII–LXIX — თბილისი',connection:'ცქირის მფარველი',subtitle:'თბილისის ამირა',description:'საჰაკ ამირა თბილისის მმართველია და ცქირის მფარველობს. მისი დახმარებით ცქირი ცდილობს ანჩის საეპისკოპოსო კათედრის დაუფლებას.',story:'ცქირის განკვეთის შემდეგ იგი თბილისში, საჰაკთან გარბის და ამირას მხარდაჭერით კვლავ ცდილობს ანჩის ხელში ჩაგდებას.',relations:'საჰაკი ცქირის მფარველია და გრიგოლთან საეკლესიო დაპირისპირების ერთ-ერთ მხარეს წარმოადგენს.'},
  {id:'tsqiri',seq:26,name:'ცქირი',short:'ცქირი',chapter:'თავი XLVIII; LXIX–LXX',era:'ანჩის საეკლესიო დაპირისპირება',place:'თავები XLVIII–LXX — ანჩი',connection:'გრიგოლის მოწინააღმდეგე',subtitle:'ანჩის საყდრის მძლავრებით დამპყრობი',description:'ცქირი საჰაკ ამირას აღზრდილი დიაკონია, რომელიც ანჩის ეპისკოპოსის საყდარს მფარველობითა და ძალაუფლებით იკავებს. მისი მოქმედება კლარჯეთის მამების, განსაკუთრებით გრიგოლის, წინააღმდეგობას იწვევს.',story:'გრიგოლი და სხვა მამები ცქირს მრავალგზის ამხელენ. საეკლესიო კრება მას განკვეთს; მოგვიანებით მისი ბრძანებით ხანძთის მონასტრის დანგრევასაც ცდილობენ, მაგრამ ცქირი კვდება.',relations:'ცქირი გრიგოლის საეკლესიო მოწინააღმდეგეა. მისი ამბავი აჩვენებს, რომ გრიგოლი ეკლესიის წესრიგის დაცვას ძალაუფლების მქონე პირებთან დაპირისპირების დროსაც ცდილობს.'},
  {id:'makari',seq:27,name:'მაკარი ოპიზელი',short:'მაკარი',chapter:'თავი LXXIV',era:'გრიგოლის სიცოცხლის მიწურულის ეპიზოდი',place:'თავი LXXIV — ხანძთა',connection:'ოპიზის მონასტრის ბერი და გრიგოლის თანამოსაუბრე',subtitle:'ოპიზელი მამა, რომელიც გრიგოლს სტუმრობს',description:'მაკარი ოპიზელი ხანდაზმულობისას გრიგოლს სტუმრობს. იგი ძველი ოპიზის მონასტრული სამყაროს წარმომადგენელია.',story:'მაკარი გრიგოლს ნათლობის საკითხზე ეკითხება — როგორ უნდა მოექცნენ მართლმადიდებლობაში მოქცეულთა შვილებს. გრიგოლი მას ეკლესიის წესის მიხედვით პასუხობს.',relations:'მაკარი გრიგოლს ძველი სულიერი კერიდან — ოპიზიდან — უკავშირდება. მათი საუბარი თხზულების დასასრულისკენ არის მოთავსებული.'}
];

const grigol = {
  id:'grigol', number:0, name:'გრიგოლ ხანძთელი', short:'გრიგოლი', type:'მზე · მთავარი პერსონაჟი', era:'VIII–IX საუკუნეები · თხზულების მიხედვით 102 წლისა გარდაიცვალა', place:'ქართლი → ოპიზა → ხანძთა → შატბერდი', chapterUrl:'https://prep.ge/literatura/grigol-khandztelis-tskhovreba/tavi-1/', chapterLinkLabel:'თავი I — გრიგოლის წარმომავლობა და აღზრდა', connection:'ტაო-კლარჯეთის სამონასტრო ცხოვრების სულიერი წინამძღოლი', subtitle:'ხანძთისა და შატბერდის აღმაშენებელი',
  description:'გრიგოლ ხანძთელი გიორგი მერჩულეს თხზულების მთავარი გმირია — VIII–IX საუკუნეების ქართველი სასულიერო მოღვაწე, მოძღვარი და მონასტერთა აღმაშენებელი. იგი წარჩინებული და მართლმორწმუნე ოჯახის შვილი იყო; ნერსე ერისთავის კარზე, დედოფლის — თავისი მამიდის — მზრუნველობით იზრდებოდა. ბავშვობიდან გამოირჩეოდა მარხვით, თავშეკავებითა და სწავლის სიყვარულით: ითვისებდა საღვთო წიგნებს, საეკლესიო გალობასა და სხვადასხვა ცოდნას.',
  story:'ქვეყნიური დიდებით შეწუხებულმა და ღვთის მოწოდებას მორჩილმა გრიგოლმა ფარულად დატოვა სამშობლო და საბასთან, თეოდორესა და ქრისტეფორესთან ერთად ოპიზაში წავიდა. იქ ორი წელი მოღვაწეობდა და სხვა მეუდაბნოე მამებისგან ლოცვას, მარხვას, სიმდაბლესა და მოთმინებას სწავლობდა. შემდეგ ხანძთაში მივიდა, ხუედიოსს შეხვდა და თანამოღვაწეებთან ერთად მონასტრის დაარსებას შეუდგა. მოგვიანებით დააარსა და განავითარა სხვა სავანეებიც, მათ შორის შატბერდი და უბე; მონასტრებში წინამძღვრები დაადგინა, მოწაფეებს სულიერად ზრდიდა და საერო ხელისუფლებას საჭიროებისას ზნეობრივ რჩევასაც აძლევდა. თხზულების XXIII თავი აღნიშნავს, რომ იგი 102 წლის ასაკს მიაღწია.',
  relations:'გრიგოლი აერთიანებს მონაზვნურ საძმოს, მონასტრების აღმშენებლებსა და საერო შემწეებს. იგი პატივს სცემს მმართველებს, როცა ისინი ეკლესიასა და საზოგადოებას ეხმარებიან, მაგრამ არ ერიდება მათ მხილებას, თუ ზნეობრივ ან საეკლესიო წესს არღვევენ. ამიტომ მისი სახე ერთდროულად გამოხატავს სულიერ სიბრძნეს, შრომისმოყვარეობას, სიმტკიცესა და პასუხისმგებლობას.'
};

const allEntries = [grigol, ...[
  ...sideCharacters.filter(x=>x.seq<=3),
  ...planets.slice(0,3),
  sideCharacters.find(x=>x.id==='abba-giorgi'),
  planets[3],
  planets[4], // აშოტი ტექსტის VI თავის პირველ წინადადებაშია მოხსენიებული
  planets[5], // გაბრიელი იმავე წინადადებაში სახელით შემდეგ ჩნდება
  ...sideCharacters.filter(x=>x.seq>=5 && x.seq<=9), // გაბრიელის ოჯახი VI თავში
  planets[6], // ფებრონია VI თავის დასასრულს ჩნდება
  ...sideCharacters.filter(x=>x.seq>=10)
].filter(Boolean)];

const galaxyScreen = document.getElementById('galaxyScreen');
const profileScreen = document.getElementById('profileScreen');
const planetLayer = document.getElementById('planetLayer');
const solarSystem = document.getElementById('solarSystem');
let currentIndex = 0;
let previousFocus = null;
const $ = id => document.getElementById(id);

function makeStars(){
  const layer = $('starfield');
  const fragment = document.createDocumentFragment();
  for(let i=0;i<115;i++){
    const star=document.createElement('span'); star.className='tiny-star';
    const x=(i*47.73+11)%100, y=(i*31.17+7)%100;
    const s=i%11===0?2.2:(i%3===0?1.5:1);
    star.style.cssText=`left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(i%13)*-.37}s;opacity:${.24+(i%5)*.13}`;
    fragment.appendChild(star);
  }
  layer.appendChild(fragment);
}

function buildPlanets(){
  const rx=[13,19,25,31,37,43,49];
  const ry=[12,17,22,27,32,37,42];
  planets.forEach((item,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className=`planet planet-${item.texture}`;
    button.dataset.id=item.id;
    button.setAttribute('aria-label',`${item.realPlanet}, მზიდან ${item.number}-ე პლანეტა: ${item.name}`);
    button.style.setProperty('--planet',item.color);
    button.style.setProperty('--planet-size',`${42+(i%3)*3}px`);
    const a=item.angle*Math.PI/180;
    button.style.left=`${50+rx[i]*Math.cos(a)}%`;
    button.style.top=`${50+ry[i]*Math.sin(a)}%`;
    button.innerHTML=`<span class="planet-number">${String(item.number).padStart(2,'0')}</span><span class="planet-name-tag">${item.realPlanet}</span><span class="planet-tooltip">${item.name}</span>`;
    button.addEventListener('click',()=>openProfile(item.id,button));
    planetLayer.appendChild(button);
  });
}

function buildSideCharacters(){
  const list=$('sideCharacterList');
  $('sideCount').textContent=String(sideCharacters.length).padStart(2,'0');
  sideCharacters.forEach((item,i)=>{
    const button=document.createElement('button');
    button.type='button'; button.className='side-character';
    button.innerHTML=`<span class="side-index">S${String(i+1).padStart(2,'0')}</span><span class="side-name">${item.name}</span><span class="side-chapter">${item.chapter}</span>`;
    button.setAttribute('aria-label',`${item.name}, ${item.chapter} — გვერდითი პერსონაჟი`);
    button.addEventListener('click',()=>openProfile(item.id,button));
    list.appendChild(button);
  });
}

function setupDraggablePanel(panelId,handleId,draggingClass){
  const panel=$(panelId);
  const handle=$(handleId);
  if(!panel||!handle)return;

  handle.tabIndex=0;
  let drag=null;
  const bounds=()=>galaxyScreen.getBoundingClientRect();
  const place=(left,top)=>{
    const area=bounds();
    const maxLeft=Math.max(area.left+8,area.right-panel.offsetWidth-8);
    const maxTop=Math.max(area.top+8,area.bottom-panel.offsetHeight-8);
    const boundedLeft=Math.max(area.left+8,Math.min(maxLeft,left));
    const boundedTop=Math.max(area.top+8,Math.min(maxTop,top));
    panel.style.left=`${boundedLeft-area.left}px`;
    panel.style.top=`${boundedTop-area.top}px`;
    panel.style.right='auto';
    panel.style.bottom='auto';
  };

  handle.addEventListener('pointerdown',event=>{
    if(event.target.closest('button')||event.button!==0)return;
    const rect=panel.getBoundingClientRect();
    place(rect.left,rect.top);
    drag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,left:rect.left,top:rect.top};
    panel.classList.add(draggingClass);
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  handle.addEventListener('pointermove',event=>{
    if(!drag||drag.pointerId!==event.pointerId)return;
    place(drag.left+(event.clientX-drag.startX),drag.top+(event.clientY-drag.startY));
  });
  const stopDrag=event=>{
    if(!drag||(event&&drag.pointerId!==event.pointerId))return;
    drag=null;
    panel.classList.remove(draggingClass);
  };
  handle.addEventListener('pointerup',stopDrag);
  handle.addEventListener('pointercancel',stopDrag);
  handle.addEventListener('lostpointercapture',stopDrag);
  handle.addEventListener('keydown',event=>{
    const moves={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]};
    const move=moves[event.key];
    if(!move)return;
    const rect=panel.getBoundingClientRect();
    place(rect.left+move[0],rect.top+move[1]);
    event.preventDefault();
  });
}

function setupSideCharacterPanel(){
  const panel=$('sideCharacterPanel');
  const toggle=$('sidePanelToggle');
  if(!panel||!toggle)return;
  setupDraggablePanel('sideCharacterPanel','sidePanelHandle','is-dragging');
  $('sidePanelHandle').setAttribute('aria-label','გვერდითი პერსონაჟების პანელი. გადაათრიე გადასაადგილებლად; გამოიყენე ისრიანი ღილაკები ზუსტი გადაადგილებისთვის.');

  toggle.addEventListener('click',()=>{
    const collapsed=panel.classList.toggle('is-collapsed');
    toggle.textContent=collapsed?'+':'−';
    toggle.setAttribute('aria-expanded',String(!collapsed));
    toggle.setAttribute('aria-label',collapsed?'გვერდითი პერსონაჟების სიის გაშლა':'გვერდითი პერსონაჟების სიის ჩაკეცვა');
    toggle.title=collapsed?'გაშლა':'ჩაკეცვა';
  });
}

function setupLegendCard(){
  setupDraggablePanel('legendCard','legendHandle','is-dragging');
}

function openProfile(id,trigger){
  const index=allEntries.findIndex(item=>item.id===id);
  if(index<0)return;
  currentIndex=index; previousFocus=trigger||document.activeElement;
  const entry=allEntries[index];
  solarSystem.classList.add('is-zooming');
  galaxyScreen.classList.remove('is-active');
  profileScreen.classList.add('is-active','is-entering');
  profileScreen.setAttribute('aria-hidden','false');
  galaxyScreen.setAttribute('aria-hidden','true');
  renderProfile(entry);
  window.setTimeout(()=>profileScreen.classList.add('is-ready'),60);
  window.setTimeout(()=>$('backButton').focus({preventScroll:true}),420);
}

function renderProfile(entry){
  $('profileType').textContent=entry.realPlanet?`${entry.realPlanet} · ${entry.type}`:(entry.type||'გვერდითი პერსონაჟი · SIDE CHARACTER');
  $('profileEra').textContent=entry.era||'';
  $('profileTitle').textContent=entry.name;
  $('profileSubtitle').textContent=entry.subtitle||'';
  $('profileDescription').textContent=entry.description||'';
  $('profilePlace').textContent=entry.place||entry.chapter||'';
  const chapterLink=$('profileChapterLink');
  if(entry.chapterUrl){
    chapterLink.href=entry.chapterUrl;
    chapterLink.hidden=false;
    $('profileChapterLinkText').textContent=entry.chapterLinkLabel||'თავის ტექსტის გახსნა';
    chapterLink.setAttribute('aria-label',`${entry.chapterLinkLabel||'თავის ტექსტის გახსნა'} — გაიხსნება ახალ ჩანართში`);
  }else{
    chapterLink.hidden=true;
    chapterLink.removeAttribute('href');
  }
  const extraChapterLink=$('profileExtraChapterLink');
  if(entry.extraChapterUrl){
    extraChapterLink.href=entry.extraChapterUrl;
    extraChapterLink.hidden=false;
    $('profileExtraChapterLinkText').textContent=entry.extraChapterLinkLabel||'დამატებითი თავის ტექსტის გახსნა';
    extraChapterLink.setAttribute('aria-label',`${entry.extraChapterLinkLabel||'დამატებითი თავის ტექსტის გახსნა'} — გაიხსნება ახალ ჩანართში`);
  }else{
    extraChapterLink.hidden=true;
    extraChapterLink.removeAttribute('href');
  }
  $('profileConnection').textContent=entry.connection||'';
  $('profileStory').textContent=entry.story||'';
  $('profileRelations').textContent=entry.relations||'';
  const progress=entry.id==='grigol'?'მზე':entry.number?`${entry.realPlanet} · ${String(entry.number).padStart(2,'0')} / 07`:`SIDE CHARACTER · ${entry.chapter||''}`;
  $('profileCounter').textContent=progress;
  $('profileSequence').textContent=entry.id==='grigol'?'მთავარი გმირი':`ქრონოლოგიური რიგი · ${currentIndex} / ${allEntries.length-1}`;
  $('artIndex').textContent=entry.id==='grigol'?'მზე · მთავარი':entry.number?`${entry.realPlanet} · პლანეტა ${String(entry.number).padStart(2,'0')}`:`SIDE CHARACTER · ${entry.chapter||''}`;
  $('artName').textContent=entry.id==='grigol'?'სულიერი წინამძღოლი':entry.short||entry.name;
  const image=$('profileImage'),fallback=$('portraitFallback'),frame=$('portraitFrame');
  if(entry.id==='grigol'){
    image.src=grigolPortrait; image.alt='გრიგოლ ხანძთელის ისტორიული ქართული მინიატურა';
    image.classList.remove('is-hidden'); fallback.style.display='none'; frame.classList.remove('generic-art');
  }else{
    image.removeAttribute('src'); image.classList.add('is-hidden'); fallback.style.display='flex';
    fallback.querySelector('span').textContent=entry.name.trim().charAt(0);
    fallback.querySelector('small').textContent=entry.short||entry.name;
    frame.classList.add('generic-art');
  }
  const dots=$('navDots'); dots.innerHTML='';
  // navigation markers are compact and represent the complete chronological list.
  allEntries.forEach((item,i)=>{
    const dot=document.createElement('button'); dot.type='button';
    dot.className=i===currentIndex?'active':'';
    dot.setAttribute('aria-label',`${item.name} — გახსნა`); dot.title=item.name;
    dot.addEventListener('click',()=>{currentIndex=i;renderProfile(allEntries[i]);animateContent();});
    dots.appendChild(dot);
  });
  $('prevButton').disabled=currentIndex===0;
  $('nextButton').disabled=currentIndex===allEntries.length-1;
  $('profileContent').scrollTop=0;
  animateContent();
}

function animateContent(){
  const content=$('profileContent'); content.style.animation='none'; void content.offsetWidth; content.style.animation='';
}
function closeProfile(){
  profileScreen.classList.remove('is-active','is-ready'); profileScreen.classList.add('is-entering');
  profileScreen.setAttribute('aria-hidden','true'); galaxyScreen.classList.add('is-active');
  galaxyScreen.setAttribute('aria-hidden','false'); solarSystem.classList.remove('is-zooming');
  window.setTimeout(()=>{if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus({preventScroll:true});},350);
}
function moveProfile(delta){
  const next=Math.max(0,Math.min(allEntries.length-1,currentIndex+delta));
  if(next===currentIndex)return; currentIndex=next; renderProfile(allEntries[currentIndex]);
}
function openGuide(){ $('guideModal').classList.add('is-open'); $('guideModal').setAttribute('aria-hidden','false'); $('closeGuide').focus({preventScroll:true}); }
function closeGuide(){ $('guideModal').classList.remove('is-open'); $('guideModal').setAttribute('aria-hidden','true'); $('helpButton').focus({preventScroll:true}); }

setupSideCharacterPanel();
setupLegendCard();
$('sunButton').addEventListener('click',()=>openProfile('grigol',$('sunButton')));
$('startButton').addEventListener('click',()=>openProfile('grigol',$('startButton')));
$('backButton').addEventListener('click',closeProfile);
$('prevButton').addEventListener('click',()=>moveProfile(-1));
$('nextButton').addEventListener('click',()=>moveProfile(1));
$('helpButton').addEventListener('click',openGuide);
$('closeGuide').addEventListener('click',closeGuide);
$('closeGuideStart').addEventListener('click',closeGuide);
$('guideModal').addEventListener('click',event=>{if(event.target===$('guideModal'))closeGuide();});
$('profileImage').addEventListener('error',()=>{ $('profileImage').classList.add('is-hidden'); $('portraitFallback').style.display='flex'; });
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if($('guideModal').classList.contains('is-open'))closeGuide();
    else if(profileScreen.classList.contains('is-active'))closeProfile();
  }
  if(profileScreen.classList.contains('is-active')&&!event.altKey&&!event.ctrlKey&&!event.metaKey){
    if(event.key==='ArrowLeft')moveProfile(-1);
    if(event.key==='ArrowRight')moveProfile(1);
  }
});

makeStars();
buildPlanets();
buildSideCharacters();
