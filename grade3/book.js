const book=[];
function lesson(name,page,phonics,words,talk,story){
 let id=book.length;
 book.push({id,name,page,phonics:phonics.split('|'),words:words.split('|').map(t=>{let [en,vi,pic]=t.split(':');return {id,en,vi,pic}}),talk:talk.split('|').map(s=>s.split('/')),story:story.split('|')})
}
lesson('Starter',7,'A B C|X Y Z','one:một:1|two:hai:2|three:ba:3|four:bốn:4|five:năm:5|six:sáu:6|seven:bảy:7|eight:tám:8|nine:chín:9|ten:mười:10',
'What comes after one?/Two.|What comes before five?/Four.|How do you spell Ben?/B, E, N.|What comes after A?/B.|What comes after nine?/Ten.|How many stars can you see?/I can see six stars.',
'I have two red pens and three blue pens.|How many pens do I have?|Five|Two|Six|How many pens are blue?|Three|Two|Five')
lesson('Hello',10,'hello|bye','bye:tạm biệt:👋|fine:khỏe:😊|goodbye:chào tạm biệt:👋|hello:xin chào:🙋|hi:chào bạn:🙋‍♀️|how:như thế nào:❓|I:tôi:🙋|thank you:cảm ơn bạn:💝|you:bạn:🫵',
'Hello. I’m Ben./Hi, Ben. I’m Mai.|Hi. How are you?/Fine, thank you.|Goodbye, Lucy./Bye, Minh.|Hello. I’m Mai./Hello, Mai. I’m Lucy.|How are you, Ben?/I’m fine, thank you.|Hi, Minh. How are you?/I’m great, thanks!',
'Mai says, “Hello, Ben. How are you?” Ben says, “Fine, thank you.” Then Mai says, “Goodbye!”|Who says hello first?|Mai|Ben|Lucy|How is Ben?|Fine|Sad|Tired')
lesson('Our names',16,'Mary|Nam','how:như thế nào:❓|my:của tôi:🙋|name:tên:🏷️|old:tuổi (trong câu hỏi về tuổi):🎂|what:cái gì:❔|your:của bạn:🫵',
'What’s your name?/My name’s Bill.|How old are you?/I’m eight years old.|What’s your name?/My name’s Linh.|How old are you, Mary?/I’m nine years old.|Are you Nam?/Yes, I am.|How do you spell Nam?/N, A, M.',
'My name’s Mary. I’m eight years old. My friend is Bill. He’s nine years old.|How old is Mary?|Eight|Nine|Ten|Who is nine years old?|Bill|Mary|Linh')
lesson('Our friends',22,'that|thank','friend:người bạn:🤝|it:nó:👉|Mr:thầy hoặc ông:👨‍🏫|Ms:cô hoặc bà:👩‍🏫|no:không:❌|teacher:giáo viên:🧑‍🏫|that:đó:👉|this:đây:👇|yes:vâng:✅',
'This is Mai./Hello, Mai!|That’s Mr Long./Hello, Mr Long!|Is this Lucy?/Yes, it is.|Is that Bill?/No, it isn’t. It’s Ben.|Is this your teacher?/Yes, it is. It’s Ms Hoa.|Is that Nam?/No, it isn’t. It’s Minh.',
'This is my teacher, Ms Hoa. That’s my friend, Ben. Ben is eight years old.|Who is my teacher?|Ms Hoa|Ben|Mr Long|Who is my friend?|Ben|Ms Hoa|Mai')
lesson('Our bodies',28,'hair|ears','ear:tai:👂|eye:mắt:👁️|face:khuôn mặt:🙂|hair:tóc:👩|hand:bàn tay:✋|mouth:miệng:👄|nose:mũi:👃|open:mở:📖|touch:chạm vào:👆',
'What’s this?/It’s a hand.|What’s this?/It’s an eye.|Touch your nose./OK!|Open your mouth./OK!|What’s this?/It’s an ear.|Touch your hair./OK!|Open your eyes./Yes, Ms Hoa.',
'Mr Long says, “Touch your ears. Open your mouth. Touch your nose.” I do all three things.|What do I touch first?|My ears|My nose|My hair|What do I open?|My mouth|My book|My hand')
lesson('My hobbies',34,'painting|running','cooking:nấu ăn:🍳|dancing:nhảy múa:💃|drawing:vẽ bằng bút:✏️|painting:vẽ bằng màu:🎨|running:chạy:🏃|singing:hát:🎤|swimming:bơi:🏊|walking:đi bộ:🚶',
'What’s your hobby?/It’s cooking.|What’s your hobby?/I like dancing.|What’s your hobby, Mai?/I like drawing.|What’s your hobby, Ben?/It’s running.|Do you like swimming?/Yes, I do.|Do you like singing?/No, I don’t. I like painting.|What do you like doing?/I like walking.',
'I’m Linh. I like drawing and painting. Nam likes swimming. We both like singing.|What does Nam do in the water?|He swims.|He draws.|He paints.|What do we both like?|Singing|Drawing|Swimming')
lesson('Our school',44,'playground|classroom','art room:phòng mỹ thuật:🎨|classroom:phòng học:🏫|computer room:phòng máy tính:🖥️|gym:nhà thể chất:🏀|library:thư viện:📚|music room:phòng âm nhạc:🎹|playground:sân chơi:🛝|school:trường học:🏫',
'Is this our classroom?/Yes, it is.|Is this our library?/No, it isn’t. It’s our art room.|Let’s go to the gym./OK, let’s go.|Let’s go to the playground./Great!|Is this our computer room?/Yes, it is.|Let’s go to the music room./OK, let’s go.',
'This is our school. We sing in the music room. We read in the library. We play in the playground.|Where do we read?|In the library.|In the gym.|In the classroom.|Where do we sing?|In the music room.|In the playground.|In the library.')
lesson('Classroom instructions',50,'speak|stand','close:đóng:📕|come in:đi vào:🚪|go out:đi ra ngoài:🚶|sit down:ngồi xuống:🪑|speak:nói:🗣️|stand up:đứng lên:🧍',
'Stand up, please!/Yes, Ms Hoa.|Sit down, please!/OK, Mr Long.|May I come in?/Yes, you can.|May I go out?/No, you can’t.|May I speak?/Yes, you can.|Close your book, please!/OK!|May I open my book?/Yes, you can.',
'Bill asks, “May I come in?” Ms Hoa says, “Yes, you can. Sit down, please. Close your book.”|Who wants to come in?|Bill|Ms Hoa|Mai|What must Bill close?|His book|His bag|The door')
lesson('My school things',56,'book|eraser','book:sách:📕|eraser:cục tẩy:🧽|notebook:vở:📓|pen:bút mực:🖊️|pencil:bút chì:✏️|pencil case:hộp bút:🖍️|ruler:thước kẻ:📏|school bag:cặp sách:🎒',
'I have a book./I have a notebook.|Do you have a pen?/Yes, I do.|Do you have an eraser?/No, I don’t.|Do you have a ruler?/Yes, I do.|What do you have?/I have a pencil case.|Do you have a school bag?/Yes, I do. It’s blue.|Do you have a pencil?/No, I don’t. I have a pen.',
'I have a red school bag. I have two pencils and a ruler in my pencil case. I don’t have an eraser.|What colour is my bag?|Red|Blue|Green|What do I need to borrow?|An eraser|A ruler|A pencil')
lesson('Colours',62,'blue|brown','black:màu đen:⚫|blue:màu xanh dương:🔵|brown:màu nâu:🟤|colour:màu sắc:🎨|green:màu xanh lá:🟢|orange:màu cam:🟠|red:màu đỏ:🔴|they:họ hoặc chúng:👫|white:màu trắng:⚪|yellow:màu vàng:🟡',
'What colour is it?/It’s blue.|What colour are they?/They’re brown.|What colour is your ruler?/It’s green.|What colour are your pencils?/They’re yellow.|What colour is your pen?/It’s black.|What colour are your books?/They’re orange.|Is your bag white?/No, it’s red.',
'My pens are black. My pencils are green. My school bag is yellow, and my ruler is white.|What colour are my pencils?|Green|Black|White|What is yellow?|My school bag|My ruler|My pen')
lesson('Break time activities',68,'football|volleyball','break time:giờ ra chơi:⏰|chat:trò chuyện:💬|play:chơi:🎮|badminton:cầu lông:🏸|basketball:bóng rổ:🏀|chess:cờ vua:♟️|football:bóng đá:⚽|table tennis:bóng bàn:🏓|volleyball:bóng chuyền:🏐|word puzzles:trò đố chữ:🧩',
'What do you do at break time?/I play badminton.|What do you do at break time?/I chat with my friends.|Do you play basketball?/Yes, I do.|What do you do at break time?/I play chess.|Do you play football?/No, I don’t. I play volleyball.|What do you play at break time?/I play table tennis.|Do you like word puzzles?/Yes, I do.',
'At break time, Lucy and Mai play badminton. Ben plays chess with Minh. I chat with my friends.|Who plays with Lucy?|Mai|Ben|Minh|What do Ben and Minh play?|Chess|Football|Badminton')
// Each row contains a short context or sentence, the missing word and two distractors.
const gaps=[
['One, two, ___, four.|three|six|ten','Six, ___, eight.|seven|five|nine','A, B, ___, D.|C|E|G','Eight, nine, ___.|ten|two|five'],
['How ___ you?|are|am|is','I ___ fine, thank you.|am|are|is','Fine, ___ you.|thank|how|bye','Hello, ___ Ben.|I’m|I|my'],
['What’s ___ name?|your|you|I','My ___ is Mary.|name|old|how','How ___ are you?|old|name|years','I’m eight ___ old.|years|year|name'],
['___ is my friend, Mai.|This|Are|Thank','Is ___ Mr Long?|that|you|my','Yes, it ___.|is|are|am','No, it ___. It’s Bill.|isn’t|aren’t|am'],
['It’s ___ ear.|an|a|two','Touch ___ nose.|your|you|I','What’s ___? It’s a hand.|this|they|two','Open your ___ and say “Ah”.|mouth|hair|hand'],
['What’s your ___? I like cooking.|hobby|name|teacher','I like ___.|dancing|danceing|dances','___ hobby is swimming.|My|I|Me','What’s your hobby? ___ painting.|It’s|They’re|You’re'],
['Is this ___ classroom?|our|we|us','Let’s ___ to the gym.|go|goes|going','We read books in the ___.|library|playground|gym','This ___ our school.|is|am|are'],
['May ___ come in?|I|my|me','Yes, you ___.|can|may I|are','Sit ___, please.|down|up|in','Stand ___, please.|up|in|down'],
['I have ___ eraser.|an|a|two','Do you ___ a ruler?|have|has|having','Yes, I ___.|do|does|have a','I have a pencil ___.|case|bag school|an'],
['What colour ___ they?|are|is|am','What colour ___ it?|is|are|am','My pens are red. ___ red.|They’re|It’s|I’m','My ruler is green. ___ green.|It’s|They’re|We’re'],
['What do you do ___ break time?|at|from|of','I ___ chess at break time.|play|plays|am','I chat ___ my friends.|with|at|of','We play table ___.|tennis|chess|puzzles']
].map(rows=>rows.map(r=>r.split('|')));
const sounds=[[],['h','b'],['M','N'],['th','th'],['h','ear'],['p','r'],['pl','cl'],['sp','st'],['oo','a'],['bl','br'],['f','v']];
lesson('My family',6,'old|sure','brother:anh hoặc em trai:👦|father:bố:👨|mother:mẹ:👩|sister:chị hoặc em gái:👧|sure:chắc chắn:👍|eleven:mười một:11|twelve:mười hai:12|thirteen:mười ba:13|fourteen:mười bốn:14|fifteen:mười lăm:15|sixteen:mười sáu:16|seventeen:mười bảy:17|eighteen:mười tám:18|nineteen:mười chín:19|twenty:hai mươi:20',
'Who’s that?/It’s my mother.|How old is she?/She’s twelve.|Who’s this?/It’s my father.|How old is he?/He’s fourteen.|Who’s this?/It’s my sister.|How old is your brother?/He’s sixteen.|Is that your sister?/Yes, it is.',
'I’m Mai. My sister is twelve. My brother is fourteen. I’m eight years old.|Who is twelve?|My sister|My brother|Mai|How old is my brother?|Fourteen|Twelve|Eight')
lesson('Jobs',12,'mother|doctor','cook:đầu bếp:🧑‍🍳|doctor:bác sĩ:🩺|driver:lái xe:🚕|farmer:nông dân:🧑‍🌾|job:nghề nghiệp:💼|nurse:y tá:🏥|singer:ca sĩ:🎤|teacher:giáo viên:👩‍🏫|worker:công nhân:👷',
'What’s her job?/She’s a doctor.|Is he a cook?/Yes, he is.|What’s his job?/He’s a driver.|Is she a cook?/No, she isn’t. She’s a singer.|Is your mother a nurse?/Yes, she is.|What’s your father’s job?/He’s a farmer.|Is he a teacher?/No, he isn’t. He’s a worker.',
'My father is a driver. My mother works at a hospital. She’s a nurse. My sister is a singer.|Who works at a hospital?|My mother|My father|My sister|What does my father do?|He’s a driver.|He’s a cook.|He’s a doctor.')
lesson('My house',18,'house|brown','bathroom:phòng tắm:🛁|bedroom:phòng ngủ:🛏️|chair:ghế:🪑|house:ngôi nhà:🏠|kitchen:nhà bếp:🍳|lamp:đèn:💡|living room:phòng khách:🛋️|table:bàn:🪵|here:ở đây:👇|there:ở kia:👉|in:ở trong:📦|on:ở trên:⬆️',
'Where’s the living room?/It’s here.|Where are the tables?/They’re in the living room.|Where’s the kitchen?/It’s there.|Where are the books?/They’re on the table.|Where’s the lamp?/It’s in the bedroom.|Where are the chairs?/They’re in the kitchen.|Is the bathroom here?/Yes, it is.',
'The chairs are in the kitchen. A lamp is on the table in my bedroom. My books are on the table, too.|Where are the chairs?|In the kitchen.|In the bathroom.|In the bedroom.|What is next to my books?|A lamp|A bed|A chair')
lesson('My bedroom',24,'room|door','bed:giường:🛏️|big:to lớn:🐘|desk:bàn học:📚|door:cửa ra vào:🚪|new:mới:✨|old:cũ:🕰️|room:căn phòng:🛋️|small:nhỏ bé:🐜|window:cửa sổ:🪟',
'There’s a desk in the room./There are two doors in the room.|The door is big./The chairs are new.|What’s in your bedroom?/There’s a bed in my bedroom.|How many windows are there?/There are two windows.|Is your desk new?/No, it’s old.|Is your room big?/No, it’s small.',
'There are two windows and one door in my room. My bed is big. My desk is small and new.|How many windows are there?|Two|One|Three|What is small and new?|The desk|The bed|The door')
lesson('At the dining table',30,'bread|meat','bean:hạt đậu:🫘|bread:bánh mì:🍞|chicken:thịt gà:🍗|egg:trứng:🥚|fish:cá:🐟|juice:nước ép:🧃|meat:thịt:🥩|milk:sữa:🥛|rice:cơm:🍚|water:nước:💧',
'Would you like some beans?/Yes, please.|What would you like to eat?/I’d like some eggs, please.|Would you like some fish?/No, thanks.|What would you like to drink?/I’d like some water, please.|Would you like some bread?/Yes, please.|What would you like to eat?/I’d like some rice and chicken.|Would you like some juice?/No, thanks. I’d like some milk.',
'Ben would like some bread and eggs. He wants milk. Lucy would like some chicken and rice. She wants water.|What would Ben like to drink?|Milk|Water|Juice|Who wants rice?|Lucy|Ben|Both of them')
lesson('My pets',40,'dog|goldfish','bird:chim:🐦|cat:mèo:🐱|dog:chó:🐶|goldfish:cá vàng:🐠|parrot:vẹt:🦜|rabbit:thỏ:🐰|many:nhiều:🌟|some:một vài:✨',
'Do you have any birds?/Yes, I do.|How many parrots do you have?/I have some.|Do you have any parrots?/No, I don’t.|How many dogs do you have?/I have many.|Do you have any rabbits?/Yes, I do.|How many cats do you have?/I have two cats.|Do you have any goldfish?/No, I don’t.',
'I have three rabbits and two cats. My friend has a dog. We both have goldfish.|How many cats do I have?|Two|Three|One|What pets do we both have?|Goldfish|Rabbits|Dogs')
lesson('Our toys',46,'kite|toy','bus:xe buýt:🚌|car:ô tô:🚗|kite:diều:🪁|plane:máy bay:✈️|ship:tàu thủy:🚢|teddy bear:gấu bông:🧸|toy:đồ chơi:🪀|train:tàu hỏa:🚂|truck:xe tải:🚚',
'He has a car./They have two trucks.|She has a kite./They have two buses.|What does he have?/He has a plane.|What does she have?/She has a teddy bear.|What do they have?/They have three ships.|Does he have a train?/Yes, he does.',
'Bill has a red car and a blue truck. His sister has a yellow kite. They have two teddy bears.|What is blue?|The truck|The car|The kite|Who has a kite?|Bill’s sister|Bill|Bill’s friend')
lesson('Playing and doing',52,'listen|singing','dancing:nhảy múa:💃|drawing a picture:vẽ một bức tranh:🖍️|listening to music:nghe nhạc:🎧|playing basketball:chơi bóng rổ:🏀|reading:đọc sách:📖|singing:hát:🎤|watching TV:xem ti vi:📺|writing:viết:✍️',
'I’m writing./I’m reading.|What are you doing?/I’m playing basketball.|What are you doing?/I’m listening to music.|Are you drawing a picture?/Yes, I am.|Are you singing?/No, I’m dancing.|What are you doing now?/I’m watching TV.',
'I’m reading a book. My brother is drawing a picture. My sister is listening to music.|What am I doing?|Reading|Writing|Singing|Who is drawing?|My brother|My sister|My mother')
lesson('Outdoor activities',58,'play|fly','cycling:đạp xe:🚴|flying a kite:thả diều:🪁|painting:vẽ bằng màu:🎨|playing badminton:chơi cầu lông:🏸|running:chạy:🏃|skating:trượt patin:🛼|skipping:nhảy dây:➰|walking:đi bộ:🚶',
'She’s playing badminton./He’s running.|What’s he doing?/He’s skating.|What’s she doing?/She’s flying a kite.|Is he cycling?/Yes, he is.|Is she walking?/No, she’s skipping.|What’s Mai doing?/She’s painting.',
'Nam and Mai are in the park. Nam is flying a kite. Mai is skipping. Ben is cycling with his father.|Who is skipping?|Mai|Nam|Ben|What is Ben doing?|Cycling|Running|Skating')
lesson('At the zoo',64,'parrot|dancing','climbing:leo trèo:🧗|counting:đếm:🔢|elephant:voi:🐘|horse:ngựa:🐴|monkey:khỉ:🐒|peacock:công:🦚|swinging:đu mình:🌿|tiger:hổ:🐯',
'What can you see?/I can see a tiger.|What’s the elephant doing?/It’s dancing.|What can you see?/I can see a peacock.|What’s the monkey doing?/It’s swinging.|Is the tiger climbing?/Yes, it is.|What’s the horse doing?/It’s running.|What’s the parrot doing?/It’s counting.',
'I can see a monkey in a tree. It’s climbing. A peacock is dancing. Two tigers are sleeping.|What is climbing?|The monkey|The peacock|A tiger|How many tigers are there?|Two|One|Three')
sounds.push(['o','ure'],['er','or'],['ou','ow'],['oo','oo'],['ea','ea'],['o','o'],['i','oy'],['n','ng'],['ay','y'],['a','a'])
gaps.push(...[
['Who’s ___? It’s my sister.|that|they|you','How ___ is he? He’s twelve.|old|many|name','She ___ eleven.|is|are|am','It’s ___ mother.|my|I|me'],
['What’s his ___? He’s a nurse.|job|name|age','Is ___ a teacher? Yes, she is.|she|he|they','He’s ___ farmer.|a|an|two','No, she ___.|isn’t|aren’t|am'],
['Where ___ the kitchen?|is|are|am','The books are ___ the table.|on|to|of','Where ___ the chairs?|are|is|am','They’re in the living ___.|room|house room|chairs'],
['There ___ two beds.|are|is|am','There ___ a desk.|is|are|be','The doors ___ new.|are|is|am','The window ___ small.|is|am|are'],
['Would you ___ some milk?|like|likes|liking','Yes, ___.|please|thanks you|am','I’d ___ some bread.|like|likes|eat to','What would you like to ___? Water, please.|drink|eat|read'],
['Do you have ___ birds?|any|a|an','How ___ cats do you have?|many|old|much','I have two ___.|dogs|dog|a dog','Yes, I ___.|do|does|am'],
['She ___ a train.|has|have|are','They ___ two buses.|have|has|is','He has ___ kite.|a|an|two','They have three ___.|ships|ship|a ship'],
['What ___ you doing?|are|is|am','I ___ reading.|am|is|are','I’m listening ___ music.|to|on|of','I’m ___ basketball.|playing|play|plays'],
['What’s ___ doing? She’s running.|she|he|they','He’s ___ a kite.|flying|fly|flies','She ___ skating.|is|are|am','He’s ___ badminton.|playing|play|plays'],
['What can you ___? A tiger!|see|sees|seeing','I can see ___ elephant.|an|a|two','The monkey ___ climbing.|is|are|am','It’s ___ in the tree.|swinging|swing|swings']
].map(rows=>rows.map(r=>r.split('|'))))
