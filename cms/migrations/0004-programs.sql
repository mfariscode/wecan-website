-- Run once on the live database (adds the programs shown on the home page focus areas and on each project page):
--   cd cms && npx wrangler d1 execute wecan-cms --remote --file=migrations/0004-programs.sql
-- Programs are taken from the named sub-programs on the old site (wecansocialinnovators.in/ourwork). Lives touched is only filled where the old site states a number.
-- Focus areas are matched by name; projects by slug. Rows are skipped if the focus area or project does not exist, and a program is not added twice.

INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','MILES: Ente Schoolilekku','focusArea',f.id,'project','miles','text','A 60-day survey of over 1,500 people in Manjeshwar identified education needs aligned with the UN Sustainable Development Goals: quality, infrastructure and accessibility.','img',''),json_object('lives',1500)), 1
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='miles')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='MILES: Ente Schoolilekku' AND json_extract(p.data,'$.project')='miles');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','MILES 2.0','focusArea',f.id,'project','miles','text','Awareness classes, a MILES club and specialised training for higher secondary students, with a focus on exam preparation strategies.','img',''),json_object()), 2
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='miles')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='MILES 2.0' AND json_extract(p.data,'$.project')='miles');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Anti-Drug Campaign','focusArea',f.id,'project','sagy','text','Anti-drug campaign in the model villages of Peruvanthanam and Vathikudy under SAGY.','img',''),json_object()), 3
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Health & well-being'
AND EXISTS (SELECT 1 FROM projects WHERE id='sagy')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Anti-Drug Campaign' AND json_extract(p.data,'$.project')='sagy');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Menstrual hygiene awareness','focusArea',f.id,'project','sagy','text','Menstrual hygiene awareness sessions in the SAGY model villages.','img',''),json_object()), 4
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Health & well-being'
AND EXISTS (SELECT 1 FROM projects WHERE id='sagy')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Menstrual hygiene awareness' AND json_extract(p.data,'$.project')='sagy');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Yoga Day celebrations','focusArea',f.id,'project','sagy','text','Yoga Day celebrations in the SAGY model villages.','img',''),json_object()), 5
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Health & well-being'
AND EXISTS (SELECT 1 FROM projects WHERE id='sagy')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Yoga Day celebrations' AND json_extract(p.data,'$.project')='sagy');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Kuttikoottam','focusArea',f.id,'project','sagy','text','A child development programme in the SAGY model villages.','img',''),json_object()), 6
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Health & well-being'
AND EXISTS (SELECT 1 FROM projects WHERE id='sagy')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Kuttikoottam' AND json_extract(p.data,'$.project')='sagy');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Biodiversity tourism','focusArea',f.id,'project','sagy','text','Biodiversity tourism projects in Peruvanthanam and Vathikudy.','img',''),json_object()), 7
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Tourism & cultural inclusion'
AND EXISTS (SELECT 1 FROM projects WHERE id='sagy')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Biodiversity tourism' AND json_extract(p.data,'$.project')='sagy');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Career Vandi','focusArea',f.id,'project','alive','text','Career guidance for high school students across 75 schools in Aluva, pointing them towards central universities and diverse career paths. Career Vandi 2.0 followed.','img',''),json_object('lives',13000)), 8
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='alive')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Career Vandi' AND json_extract(p.data,'$.project')='alive');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Lakshyam','focusArea',f.id,'project','alive','text','Job orientation for college students, laying a foundation for their professional journeys.','img',''),json_object('lives',1000)), 9
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='alive')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Lakshyam' AND json_extract(p.data,'$.project')='alive');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Smart Villages planning','focusArea',f.id,'project','krea','text','Working to uplift 100 villages in Perinthalmanna into Smart Villages, with tailor-made solutions for each village''s challenges.','img',''),json_object()), 10
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Digital innovation & public sector efficiency'
AND EXISTS (SELECT 1 FROM projects WHERE id='krea')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Smart Villages planning' AND json_extract(p.data,'$.project')='krea');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Walk with MLA internship','focusArea',f.id,'project','walk','text','Students from universities gain hands-on governance experience through internships, Panchayat Secretary sessions and Legislative Assembly meetings.','img',''),json_object()), 11
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='walk')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Walk with MLA internship' AND json_extract(p.data,'$.project')='walk');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Connect Leaders','focusArea',f.id,'project','connect','text','Instils civic responsibility and social commitment in high school, higher secondary and college students of Kundara.','img',''),json_object()), 12
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='connect')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Connect Leaders' AND json_extract(p.data,'$.project')='connect');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Scholars Cap','focusArea',f.id,'project','connect','text','Financial literacy, career guidance and life skills for students of Kundara.','img',''),json_object()), 13
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='connect')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Scholars Cap' AND json_extract(p.data,'$.project')='connect');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Chirak Career CAP','focusArea',f.id,'project','chirak','text','Getting more students of Chalakudy enrolled in central universities.','img',''),json_object()), 14
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='chirak')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Chirak Career CAP' AND json_extract(p.data,'$.project')='chirak');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','CHIRAK 2.0','focusArea',f.id,'project','chirak','text','Holistic development of Chalakudy, aiming to reach 250,000 residents starting with central university enrolments.','img',''),json_object('lives',250000)), 15
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='chirak')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='CHIRAK 2.0' AND json_extract(p.data,'$.project')='chirak');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Connect 2022 orientation','focusArea',f.id,'project','connect22','text','Orientation for around 200 students and parents on central universities, their courses, admissions and training.','img',''),json_object('lives',200)), 16
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='connect22')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Connect 2022 orientation' AND json_extract(p.data,'$.project')='connect22');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Samam Samskarikam Cultural Fest','focusArea',f.id,'project','connect22','text','A cultural fest held with the District Panchayat as part of Connect 2022.','img',''),json_object()), 17
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Tourism & cultural inclusion'
AND EXISTS (SELECT 1 FROM projects WHERE id='connect22')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Samam Samskarikam Cultural Fest' AND json_extract(p.data,'$.project')='connect22');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Green Worms','focusArea',f.id,'project','connect22','text','A mangrove cleanup initiative carried out during Connect 2022.','img',''),json_object()), 18
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Environmental conservation & restoration'
AND EXISTS (SELECT 1 FROM projects WHERE id='connect22')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Green Worms' AND json_extract(p.data,'$.project')='connect22');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','UYARE tutoring and help desk','focusArea',f.id,'project','uyare','text','Tutors and a help desk helped SC/ST students prepare for entrance exams; 346 cleared the CUET exam.','img',''),json_object('lives',600)), 19
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='uyare')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='UYARE tutoring and help desk' AND json_extract(p.data,'$.project')='uyare');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Career Path','focusArea',f.id,'project','uyare','text','Connected students with top universities.','img',''),json_object('lives',20000)), 20
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='uyare')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Career Path' AND json_extract(p.data,'$.project')='uyare');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','CUET training','focusArea',f.id,'project','prathyasha','text','Targeted CUET training with flexible online classes and a dedicated help desk for higher secondary students in Vaikom.','img',''),json_object('lives',600)), 21
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='prathyasha')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='CUET training' AND json_extract(p.data,'$.project')='prathyasha');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Learning City Cadets','focusArea',f.id,'project','thilakkam','text','Sub-project of Thilakkam, Thrissur''s UNESCO Learning City initiative.','img',''),json_object()), 22
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='thilakkam')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Learning City Cadets' AND json_extract(p.data,'$.project')='thilakkam');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Pathfinder','focusArea',f.id,'project','thilakkam','text','Sub-project of Thilakkam guiding students on career paths.','img',''),json_object()), 23
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='thilakkam')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Pathfinder' AND json_extract(p.data,'$.project')='thilakkam');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','SENSE 2023','focusArea',f.id,'project','thilakkam','text','Scientific exploration programme for students.','img',''),json_object('lives',174)), 24
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='thilakkam')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='SENSE 2023' AND json_extract(p.data,'$.project')='thilakkam');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','CAN 2023','focusArea',f.id,'project','thilakkam','text','Guidance for civil service aspirants under the Learn for Knowledge pillar.','img',''),json_object()), 25
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='thilakkam')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='CAN 2023' AND json_extract(p.data,'$.project')='thilakkam');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Workshop on Financial Literacy','focusArea',f.id,'project','ycb','text','Financial literacy workshop for high school and higher secondary students of Ernakulam.','img',''),json_object()), 26
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Entrepreneurship & workforce development'
AND EXISTS (SELECT 1 FROM projects WHERE id='ycb')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Workshop on Financial Literacy' AND json_extract(p.data,'$.project')='ycb');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Commerce Conclave','focusArea',f.id,'project','ycb','text','Conclave bringing commerce professionals and students together.','img',''),json_object()), 27
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Entrepreneurship & workforce development'
AND EXISTS (SELECT 1 FROM projects WHERE id='ycb')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Commerce Conclave' AND json_extract(p.data,'$.project')='ycb');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Commerce Quest','focusArea',f.id,'project','ycb','text','Competition for young entrepreneurs in school.','img',''),json_object()), 28
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Entrepreneurship & workforce development'
AND EXISTS (SELECT 1 FROM projects WHERE id='ycb')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Commerce Quest' AND json_extract(p.data,'$.project')='ycb');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Aptitude assessment and career counselling','focusArea',f.id,'project','steps','text','Aptitude assessments, career counselling and industry interactions for students in Kottakkal.','img',''),json_object()), 29
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='steps')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Aptitude assessment and career counselling' AND json_extract(p.data,'$.project')='steps');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Commerce webinars','focusArea',f.id,'project','steps','text','Specialised sessions and webinars on commerce careers.','img',''),json_object()), 30
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='steps')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Commerce webinars' AND json_extract(p.data,'$.project')='steps');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Cadet training','focusArea',f.id,'project','steps','text','Cadet training connecting students with industry professionals.','img',''),json_object()), 31
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='steps')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Cadet training' AND json_extract(p.data,'$.project')='steps');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Aptitude tests and career counselling','focusArea',f.id,'project','ranni','text','Aptitude tests and expert career counselling for students of Ranni.','img',''),json_object('lives',5000)), 32
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='ranni')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Aptitude tests and career counselling' AND json_extract(p.data,'$.project')='ranni');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Career conclaves','focusArea',f.id,'project','ranni','text','Conclaves featuring industry leaders and professionals.','img',''),json_object()), 33
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='ranni')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Career conclaves' AND json_extract(p.data,'$.project')='ranni');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Mega Commerce Science Webinars','focusArea',f.id,'project','ranni','text','Webinars to build knowledge in commerce and science fields.','img',''),json_object()), 34
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='ranni')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Mega Commerce Science Webinars' AND json_extract(p.data,'$.project')='ranni');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Olympia Scholarship Training','focusArea',f.id,'project','ranni','text','Training for competitive exams and scholarships.','img',''),json_object()), 35
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='ranni')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Olympia Scholarship Training' AND json_extract(p.data,'$.project')='ranni');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','SPARK','focusArea',f.id,'project','revive','text','Career counselling, aptitude assessments, industry interactions and mentorship for students in Kalpetta.','img',''),json_object()), 36
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='revive')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='SPARK' AND json_extract(p.data,'$.project')='revive');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Thalir','focusArea',f.id,'project','revive','text','Financial aid and skill-building for Plus Two students in Meppadi Gramapanchayath, with Malabar Group.','img',''),json_object()), 37
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Disaster resilience & recovery'
AND EXISTS (SELECT 1 FROM projects WHERE id='revive')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Thalir' AND json_extract(p.data,'$.project')='revive');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Sumedha Mega Quiz','focusArea',f.id,'project','sumedha','text','Mega quiz competition that builds knowledge and analytical skills.','img',''),json_object()), 38
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='sumedha')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Sumedha Mega Quiz' AND json_extract(p.data,'$.project')='sumedha');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','LSS and USS exam training','focusArea',f.id,'project','sumedha','text','Specialised training for LSS and USS exams.','img',''),json_object()), 39
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='sumedha')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='LSS and USS exam training' AND json_extract(p.data,'$.project')='sumedha');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Career Guidance Program','focusArea',f.id,'project','sumedha','text','Expert mentorship and career exploration, with a cadets programme.','img',''),json_object()), 40
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='sumedha')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Career Guidance Program' AND json_extract(p.data,'$.project')='sumedha');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Science Brigade','focusArea',f.id,'project','smart2','text','Specialised Science Brigade programme for students in Palakkad.','img',''),json_object()), 41
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='smart2')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Science Brigade' AND json_extract(p.data,'$.project')='smart2');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Commerce Brigade','focusArea',f.id,'project','smart2','text','Specialised Commerce Brigade programme building an entrepreneurial mindset.','img',''),json_object()), 42
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Entrepreneurship & workforce development'
AND EXISTS (SELECT 1 FROM projects WHERE id='smart2')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Commerce Brigade' AND json_extract(p.data,'$.project')='smart2');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Mega Scholarship Exam','focusArea',f.id,'project','kites','text','Identifies and rewards meritorious students with financial support for their education.','img',''),json_object()), 43
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='kites')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Mega Scholarship Exam' AND json_extract(p.data,'$.project')='kites');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Aptitude tests','focusArea',f.id,'project','kites','text','Tests that assess students'' strengths and interests and guide career options.','img',''),json_object()), 44
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='kites')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Aptitude tests' AND json_extract(p.data,'$.project')='kites');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Career guidance sessions','focusArea',f.id,'project','kites','text','Sessions by experts helping students explore career paths.','img',''),json_object()), 45
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Education & lifelong learning'
AND EXISTS (SELECT 1 FROM projects WHERE id='kites')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Career guidance sessions' AND json_extract(p.data,'$.project')='kites');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Mega cleaning campaign','focusArea',f.id,'project','kannur','text','Mega-cleaning at the Kannur Thalassery Sea Bridge with NCC and NSS students and Haritha Karma Sena members.','img',''),json_object()), 46
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Environmental conservation & restoration'
AND EXISTS (SELECT 1 FROM projects WHERE id='kannur')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Mega cleaning campaign' AND json_extract(p.data,'$.project')='kannur');
INSERT INTO items (collection,data,sort)
SELECT 'programs', json_patch(json_object('name','Financial literacy for Sreekandapuram','focusArea',f.id,'project','prajyothi','text','Financial literacy for women collectives, frontline workers, students, livelihood groups and small traders; Sreekandapuram became the first Financially Literate Municipality.','img',''),json_object()), 47
FROM items f WHERE f.collection='focusAreas' AND json_extract(f.data,'$.name')='Entrepreneurship & workforce development'
AND EXISTS (SELECT 1 FROM projects WHERE id='prajyothi')
AND NOT EXISTS (SELECT 1 FROM items p WHERE p.collection='programs' AND json_extract(p.data,'$.name')='Financial literacy for Sreekandapuram' AND json_extract(p.data,'$.project')='prajyothi');
