-- Run once on an existing database:
--   cd cms && npx wrangler d1 execute wecan-cms --remote --file=migrations/0002-page-text.sql
-- Page-text records (homePage, aboutPage, ...) are created automatically with their defaults; this adds the new lists.
INSERT INTO items (collection,data,sort) VALUES ('founders','{"name":"Akhil Kuriyan","role":"CEO","title":"Chief Executive Officer","photo":"/media/images/live/founder-akhil.png"}',1);
INSERT INTO items (collection,data,sort) VALUES ('founders','{"name":"Suhail V A","role":"COO","title":"Chief Operating Officer","photo":"/media/images/live/founder-suhail.png"}',2);
INSERT INTO items (collection,data,sort) VALUES ('founders','{"name":"Sharjet K V","role":"HR","title":"Human Resources","photo":"/media/images/live/founder-sharjet.png"}',3);
INSERT INTO items (collection,data,sort) VALUES ('chapters','{"label":"Where we trained","title":"Rajiv Gandhi National Institute of Youth Development","body":"We graduated with expertise in development policy, social innovation, entrepreneurship and local governance, plus real practice in policy formulation, field research and stakeholder engagement.","icon":"M2 9l10-5 10 5-10 5L2 9zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"}',1);
INSERT INTO items (collection,data,sort) VALUES ('chapters','{"label":"Where we started","title":"Vibrant Community Action Network","body":"At VCAN we saw grassroots development work across many kinds of communities. Inspired by it, three of us came together and formed We Can, focused on socio-economic progress.","icon":"M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"}',2);
INSERT INTO items (collection,data,sort) VALUES ('chapters','{"label":"What drives us","title":"Research-backed social change","body":"A team of young professionals skilled in social research backs every initiative, so each one is informed, has impact and inspires real collaboration with government.","icon":"M13 2L4 14h7l-1 8 9-12h-7l1-8z"}',3);
INSERT INTO items (collection,data,sort) VALUES ('expertise','{"title":"Development policy","body":"Evidence-based policy that answers local needs."}',1);
INSERT INTO items (collection,data,sort) VALUES ('expertise','{"title":"Social innovation","body":"Unconventional programmes that fit each community."}',2);
INSERT INTO items (collection,data,sort) VALUES ('expertise','{"title":"Entrepreneurship","body":"Skills and pathways that build livelihoods."}',3);
INSERT INTO items (collection,data,sort) VALUES ('expertise','{"title":"Local governance","body":"Working inside panchayats, municipalities and assemblies."}',4);
INSERT INTO items (collection,data,sort) VALUES ('internshipHighlights','{"value":"8","title":"Programmes run","body":"From Kasaragod in 2021 to the UNESCO Learning City in Thrissur."}',1);
INSERT INTO items (collection,data,sort) VALUES ('internshipHighlights','{"value":"400","title":"Students trained at Genesis","body":"A two-day camp on needs assessment for the KREA Commune project."}',2);
INSERT INTO items (collection,data,sort) VALUES ('internshipHighlights','{"value":"600+","title":"Students reached by interns","body":"Through CUET orientation sessions led by Malayalam University interns."}',3);
INSERT INTO items (collection,data,sort) VALUES ('internshipPerks','{"text":"Open to students from any university"}',1);
INSERT INTO items (collection,data,sort) VALUES ('internshipPerks','{"text":"Field work, research and admin roles"}',2);
INSERT INTO items (collection,data,sort) VALUES ('internshipPerks','{"text":"Volunteer programme also available"}',3);
