const content = [
['At my birthday party','p',6,'pasta|popcorn|pizza','mì Ý|bỏng ngô|bánh pizza',1,'The popcorn is yummy.'],
['In the backyard','k',9,'kite|bike|kitten','diều|xe đạp|mèo con',45,'Is she flying a kite?','Yes, she is.','No, she isn’t.'],
['At the seaside','s',14,'sail|sand|sea','cánh buồm|cát|biển',8,'Let’s look at the sea!'],
['In the countryside','r',17,'rainbow|river|road','cầu vồng|dòng sông|con đường',9,'What can you see?','I can see a rainbow.'],
['In the classroom','q',23,'question|square|quiz','câu hỏi|hình vuông|bài đố',46,'What’s he doing?','He’s doing a quiz.'],
['On the farm','x',26,'box|fox|ox','cái hộp|con cáo|bò đực kéo cày',16,'Is there a fox?','Yes, there is.','No, there isn’t.'],
['In the kitchen','j',31,'juice|jelly|jam','nước ép|thạch|mứt',20,'Pass me the jam, please.','Here you are.'],
['In the village','v',34,'village|van|volleyball','ngôi làng|xe chở khách nhỏ|bóng chuyền',22,'Can you draw a van?','Yes, I can.','No, I can’t.'],
['In the grocery store','y',40,'yogurt|yams|yo-yos','sữa chua|những củ khoai mỡ|những chiếc yo-yo',25,'What do you want?','I want some yams.'],
['At the zoo','z',43,'zoo|zebu|zebra','sở thú|bò u|ngựa vằn',27,'Do you like the zoo?','Yes, I do.','No, I don’t.'],
['In the playground','i',48,'sliding|riding|driving','chơi cầu trượt|đạp xe|lái xe',32,'They’re driving cars.'],
['At the café','a',51,'grapes|cake|table','nho|bánh kem|cái bàn',34,'The cake is on the table.','The grapes are on the table.'],
['In the maths class','n',57,'eleven|thirteen|fourteen|fifteen','11|13|14|15','11','What number is it?','It’s eleven.'],
['At home','er',60,'brother|sister|grandmother','anh hoặc em trai|chị hoặc em gái|bà',36,'How old is your brother?','He’s nineteen.'],
['In the clothes shop','sh',65,'shirts|shoes|shorts','áo sơ mi|giày|quần đùi',40,'Where are the shoes?','Over there.'],
['At the campsite','t',68,'tent|teapot|blanket','lều|ấm trà|chăn',47,'Is the blanket near the tent?','No, it isn’t. It’s in the tent.']
];
const recordings={}; // English text -> relative path to teacher audio
const units=content.map(([name,sound,page,en,vi,pic,...lines],i)=>({name,sound,page,pic,lines,id:i+1,words:en.split('|').map((word,j)=>({word,vi:vi.split('|')[j],pic:i===12?vi.split('|')[j]:i*3+j-(i>12?3:0),sound}))}));
