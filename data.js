// 示範資料：課程內容、帳號與紀錄皆為練習用途自行撰寫
const T=(s)=>s.trim().split('\n').map(l=>{const m=l.match(/^(\d+):(\d+)\s+(.+)$/);return {t:+m[1]*60+ +m[2],text:m[3]}});
const SEED={
users:[
{id:'u1',name:'示範學生',email:'student@demo.test',role:'student',limit:null,on:true,joined:'2026/9/21',line:false},
{id:'u2',name:'示範教師',email:'teacher@demo.test',role:'teacher',limit:null,on:true,joined:'2026/8/1',line:false},
{id:'u3',name:'示範管理員',email:'admin@demo.test',role:'admin',limit:null,on:true,joined:'2026/8/1',line:false},
{id:'u4',name:'同學 A',email:'a@demo.test',role:'student',limit:null,on:true,joined:'2026/9/22',line:true},
{id:'u5',name:'同學 B',email:'b@demo.test',role:'student',limit:10,on:true,joined:'2026/9/23',line:false}],
courses:[
{id:'c1',name:'AI 入門基礎課',desc:'從自然語言處理到大語言模型',status:'已發布',teacher:'u2',date:'2026/9/1',students:['u1','u4','u5']},
{id:'c2',name:'影片處理工具 - OpenCV',desc:'影像讀取、處理與物件偵測',status:'已發布',teacher:'u2',date:'2026/9/6',students:['u1','u4']},
{id:'c3',name:'Marketing',desc:'尚未上傳影片',status:'草稿',teacher:'u2',date:'2026/9/28',students:[]}],
videos:[
{id:'v1',title:'第一講：什麼是自然語言處理',courses:['c1'],status:'完成',date:'2026/9/1',dur:480,segs:T(`
0:00 自然語言就是人類平常說話和書寫用的語言，例如中文、英文、日文。它是自然演變出來的，和人工設計的程式語言不同。
1:10 程式語言有嚴格的語法，少一個符號就無法執行；自然語言則常有省略、歧義和語氣，同一句話在不同情境可以有不同意思。
2:30 自然語言處理簡稱 NLP，目的是讓電腦能分析、理解並產生人類的語言。常見應用有機器翻譯、語音助理、情緒分析和問答系統。
4:20 處理中文的第一步通常是斷詞，因為中文的詞和詞之間沒有空格。斷詞錯誤會讓後面的理解也跟著出錯。
6:05 早期的 NLP 依靠人工寫規則，後來改用統計方法，現在則以深度學習模型為主流。`)},
{id:'v2',title:'第二講：詞向量與語意',courses:['c1'],status:'完成',date:'2026/9/8',dur:540,segs:T(`
0:00 電腦只看得懂數字，所以要先把文字轉換成數字，這個過程叫做向量化，也稱為 embedding。
1:35 詞向量會把意思相近的詞放在相近的位置，例如國王和皇后的向量距離，會比國王和香蕉更近。
3:20 比較兩個向量是否相似，常用餘弦相似度。它計算兩個向量的夾角，數值越接近 1 代表語意越相近。
5:10 語意搜尋就是把問題和文件都轉成向量，再找出最相似的內容，所以就算用字不同也可能找得到。
7:15 詞向量的限制是同一個詞只有一個向量，無法分辨蘋果是水果還是公司，後來的模型會依上下文產生不同的向量。`)},
{id:'v3',title:'第三講：大語言模型與 GPT',courses:['c1'],status:'完成',date:'2026/9/15',dur:600,segs:T(`
0:00 大語言模型簡稱 LLM，是用大量文字訓練出來的模型，核心能力是根據前文預測下一個詞。
1:40 GPT 是 Generative Pre-trained Transformer 的縮寫，意思是生成式、預先訓練，並且使用 Transformer 架構。
3:15 Transformer 的關鍵是注意力機制，它讓模型在讀每個詞的時候，判斷句子裡哪些詞比較重要。
5:30 ChatGPT 是在 GPT 模型上，再用人類回饋進行微調，讓回答更符合人的需求和對話習慣。
7:40 模型有時會產生幻覺，也就是說出聽起來合理但其實錯誤的內容，所以重要資訊一定要查證來源。`)},
{id:'v4',title:'第四講：RAG 與 AI 倫理',courses:['c1'],status:'完成',date:'2026/9/22',dur:570,segs:T(`
0:00 RAG 是檢索增強生成，做法是先從資料庫找出相關片段，再請語言模型根據這些片段回答，可以減少幻覺。
2:05 建立 RAG 時要先把長文件切成小片段。片段太短會缺少上下文，太長則會混入不相關的內容。
4:00 AI 的道德問題包含偏見、隱私、著作權和責任歸屬。訓練資料如果有偏見，模型的判斷也會帶有偏見。
6:10 要降低 AI 的道德風險，可以檢查訓練資料、保留人工審核、標示 AI 生成內容，並讓使用者知道資料如何被使用。`)},
{id:'v5',title:'第一講：OpenCV 安裝與讀取影像',courses:['c2'],status:'完成',date:'2026/9/6',dur:420,segs:T(`
0:00 OpenCV 是開放原始碼的電腦視覺函式庫，可以處理圖片和影片，支援 Python 和 C++。
1:20 在 Python 安裝 OpenCV 可以使用 pip install opencv-python，程式中用 import cv2 載入。
2:45 讀取圖片使用 cv2.imread，顯示圖片使用 cv2.imshow。如果路徑錯誤，imread 會回傳 None 而不是直接報錯。
4:50 OpenCV 讀進來的顏色順序是 BGR，不是常見的 RGB，所以搭配其他套件顯示時顏色可能會不對，要用 cvtColor 轉換。`)},
{id:'v6',title:'第二講：灰階、模糊與邊緣偵測',courses:['c2'],status:'完成',date:'2026/9/13',dur:480,segs:T(`
0:00 灰階處理會把三個顏色通道變成一個亮度通道，資料量變少，後續運算也比較快。
1:50 高斯模糊可以降低影像雜訊，核心大小必須是奇數，數字越大畫面越模糊。
3:40 Canny 邊緣偵測會找出亮度變化明顯的地方，需要設定高低兩個門檻值，門檻太低會抓到很多雜訊。
5:50 二值化是把影像變成只有黑和白，常用在文字辨識之前的前處理。`)},
{id:'v7',title:'第三講：OpenCV 與 YOLO 物件偵測',courses:['c2'],status:'完成',date:'2026/9/20',dur:510,segs:T(`
0:00 YOLO 是 You Only Look Once 的縮寫，是一種物件偵測模型，看一次畫面就能同時找出物件的位置和類別。
2:00 OpenCV 和 YOLO 的差異在於，OpenCV 是影像處理工具箱，YOLO 是負責辨識物件的深度學習模型，兩者常常一起使用。
4:10 常見流程是用 OpenCV 讀取攝影機的每一幀畫面，交給 YOLO 偵測，再用 OpenCV 把方框和名稱畫回畫面。
6:30 信心分數代表模型對偵測結果的把握，門檻設太低會有誤判，設太高則會漏掉物件。`)}],
watched:{u1:['v1','v2','v5']},
chats:[{id:'h1',uid:'u1',cid:'c1',date:'2026/12/20',msgs:[]}],
qlog:[
{uid:'u4',cid:'c1',q:'什麼是大語言模型？',hit:true,refs:['v3'],at:'2026/12/18'},
{uid:'u5',cid:'c1',q:'大語言模型是什麼？',hit:true,refs:['v3'],at:'2026/12/19'},
{uid:'u4',cid:'c1',q:'AI 有什麼道德問題？',hit:true,refs:['v4'],at:'2026/12/19'},
{uid:'u1',cid:'c1',q:'什麼是自然語言？',hit:true,refs:['v1'],at:'2026/12/20'},
{uid:'u1',cid:'c2',q:'OpenCV 和 YOLO 的差異？',hit:true,refs:['v7'],at:'2026/12/22'},
{uid:'u5',cid:'c1',q:'期末考什麼時候？',hit:false,refs:[],at:'2026/12/23'}],
scripts:[
{id:'s1',cid:'c1',topic:'什麼是大語言模型？',ver:1,status:'已上架',meta:0},
{id:'s2',cid:'c1',topic:'AI 有什麼道德問題？',ver:1,status:'已生成',meta:0}],
shorts:[
{id:'k1',sid:'s1',cid:'c1',title:'什麼是大語言模型？',status:'已上架',date:'2026/12/10',lines:['大語言模型到底在做什麼？','它讀過大量文字','核心能力：預測下一個詞','所以能聊天、寫作、翻譯','但它也會說錯','重要資訊，記得查證！']},
{id:'k2',sid:null,cid:'c2',title:'OpenCV 跟 YOLO 的關係是什麼？',status:'已上架',date:'2026/12/15',lines:['OpenCV？YOLO？','OpenCV 是影像工具箱','YOLO 是辨識物件的模型','OpenCV 讀畫面','YOLO 找物件','兩個是好搭檔！']},
{id:'k3',sid:'s2',cid:'c1',title:'AI 有什麼道德問題？',status:'待審核',date:'2026/12/24',lines:['AI 會有偏見嗎？','會，資料有偏見，AI 就有','還有隱私和著作權','出錯了誰負責？','保留人工審核','標示 AI 生成內容']}],
notes:[
{id:'n1',to:'student',title:'歡迎使用',body:'可以從「我的課程」開始看影片與提問。',at:'2026/12/20',read:[]},
{id:'n2',to:'teacher',title:'有短影片待審核',body:'「AI 有什麼道德問題？」已送審。',at:'2026/12/24',read:[],go:'#/app/review'}],
reports:[
{id:'r1',uid:'u1',type:'畫面操作',level:'低',body:'希望影片區可以放大一點',status:'待處理',at:'2026/12/22'},
{id:'r2',uid:'u4',type:'課程或影片',level:'高',body:'影片播放到一半會卡住',status:'已解決',at:'2026/12/18'}],
events:[{type:'登入',uid:'u4',cid:null,at:'2026/12/23'},{type:'點開影片',uid:'u1',cid:'c2',at:'2026/12/22'},{type:'提問',uid:'u1',cid:'c2',at:'2026/12/22'},{type:'短影音',uid:'u4',cid:'c1',at:'2026/12/19'}]
};
