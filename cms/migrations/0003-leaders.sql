-- Run once on an existing database (do NOT re-run schema.sql/seed.sql, they drop data):
--   cd cms && npx wrangler d1 execute wecan-cms --remote --file=migrations/0003-leaders.sql
-- Adds the Leaders list: a project points at a leader, so changing a designation (MLA -> Minister, new MP, ...) is one edit.
ALTER TABLE projects ADD COLUMN leader_id INTEGER;

INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"A.K.M. Ashraf","designation":"MLA","area":"Manjeshwar","photo":""}',1);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Adv. Dean Kuriakose","designation":"MP","area":"Idukki","photo":""}',2);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Anwar Sadath","designation":"MLA","area":"Aluva","photo":""}',3);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Najeeb Kanthapuram","designation":"MLA","area":"Perinthalmanna","photo":""}',4);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Adv. Sajeev Joseph","designation":"MLA","area":"Irikkur","photo":""}',5);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"P.C. Vishnunadh","designation":"MLA","area":"Kundara","photo":""}',6);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Saneesh Kumar Joseph","designation":"MLA","area":"Chalakudy","photo":""}',7);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Baby Balakrishnan","designation":"","area":"Kasaragod","photo":""}',8);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Samshad Marakkar","designation":"","area":"Wayanad","photo":""}',9);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"C.K. Asha","designation":"MLA","area":"Vaikom","photo":""}',10);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Chandi Oommen","designation":"MLA","area":"Puthuppally","photo":""}',11);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Ramesh Chennithala","designation":"MLA","area":"Haripad","photo":""}',12);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"T.J. Vinod","designation":"MLA","area":"Ernakulam","photo":""}',13);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"I.C. Balakrishnan","designation":"MLA","area":"Sulthan Bathery","photo":""}',14);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"M.K. Varghese","designation":"Mayor","area":"Thrissur Corporation","photo":""}',15);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Shafi Parambil","designation":"MLA","area":"Palakkad","photo":""}',16);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Arun K Vijayan","designation":"","area":"Kannur","photo":""}',17);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Prof. K.K. Abid Hussain Thangal","designation":"MLA","area":"Kottakkal","photo":""}',18);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Adv. Pramod Narayan","designation":"MLA","area":"Ranni","photo":""}',19);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"T. Siddique","designation":"MLA","area":"Kalpetta","photo":""}',20);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"E.T. Taison Master","designation":"MLA","area":"Kaipamangalam","photo":""}',21);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Rahul Mamkoottathil","designation":"MLA","area":"Palakkad","photo":""}',22);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Adv. Mons Joseph","designation":"MLA","area":"Kaduthuruthy","photo":""}',23);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Sreekandapuram Municipality","designation":"","area":"Sreekandapuram","photo":""}',24);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"Perumbadappu Gramapanchayat","designation":"","area":"Perumbadappu","photo":""}',25);
INSERT INTO items (collection,data,sort) VALUES ('leaders','{"name":"P.N. Vaishak","designation":"Councillor","area":"Wadakkanchery Municipality","photo":""}',26);

-- Link each project to its leader (lead text stays as a fallback)
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='A.K.M. Ashraf') WHERE id='miles';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Adv. Dean Kuriakose') WHERE id='sagy';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Anwar Sadath') WHERE id='alive';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Najeeb Kanthapuram') WHERE id='krea';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Adv. Sajeev Joseph') WHERE id='walk';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='P.C. Vishnunadh') WHERE id='connect';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Saneesh Kumar Joseph') WHERE id='chirak';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Baby Balakrishnan') WHERE id='connect22';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Samshad Marakkar') WHERE id='uyare';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='C.K. Asha') WHERE id='prathyasha';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Chandi Oommen') WHERE id='vidhya';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Ramesh Chennithala') WHERE id='hope';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='T.J. Vinod') WHERE id='ycb';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='I.C. Balakrishnan') WHERE id='flare';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='M.K. Varghese') WHERE id='thilakkam';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Shafi Parambil') WHERE id='smart';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Arun K Vijayan') WHERE id='kannur';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Prof. K.K. Abid Hussain Thangal') WHERE id='steps';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Adv. Pramod Narayan') WHERE id='ranni';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='T. Siddique') WHERE id='revive';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='E.T. Taison Master') WHERE id='sumedha';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Rahul Mamkoottathil') WHERE id='smart2';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Adv. Mons Joseph') WHERE id='kites';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Sreekandapuram Municipality') WHERE id='prajyothi';
UPDATE projects SET leader_id = (SELECT id FROM items WHERE collection='leaders' AND json_extract(data,'$.name')='Perumbadappu Gramapanchayat') WHERE id='disha';

-- Media & PR leaders now point at a leader record (name/designation come from it)
UPDATE items SET data = json_object('leader', (SELECT l.id FROM items l WHERE l.collection='leaders' AND json_extract(l.data,'$.name')=json_extract(items.data,'$.name')), 'role', '') WHERE collection='mediaLeaders';
