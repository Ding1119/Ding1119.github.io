/* ============================================================
   所有文字和照片都在這個檔案。
   照片寫法有兩種：
     "117261_491739.jpeg"        原網站的照片編號（檔案在 media/photos/，副檔名是 .jpg）
     "media/我的影片.mp4"         自己放進 media/ 的 .mp4 .gif .jpg .png
   區塊順序就是下面 sections 的順序，刪掉整段就不會顯示。
   ============================================================ */
window.SITE = {
  layout: "horizontal",      // "horizontal" 左右捲動；"vertical" 上下捲動
  photos: "local",           // "local" 用 media/photos/ 裡的照片；"online" 用原網站的圖片網址
  slideSeconds: 4,           // 會議照片每張停留幾秒
  me: "Jun-En Ding",

  sections: [
    { type: "hero", id: "home", nav: "Home",
      title: "Jun-En Ding",
      lines: ["Harvard Medical School, Brigham and Women's Hospital, MA, USA"],
      email: "jding12@bwh.harvard.edu",
      portrait: "940248_631936.jpeg",
      logo: "601871_685243.png", logoAlt: "AI Neuroimaging and Healthcare Lab",
      background: "media/hero.mp4", poster: "media/hero.jpg",
      heading: "Research interests",
      text: [
        "I am a <b>Postdoctoral Research Fellow at Harvard Medical School and Brigham and Women's Hospital (BWH)</b>. I completed my Ph.D. in Systems Engineering at <a href='https://www.stevens.edu/'>Stevens Institute of Technology</a>, advised by Prof. <a href='https://scholar.google.com/citations?hl=en&user=HVZdbX0AAAAJ&view_op=list_works&sortby=pubdate'>Feng Liu</a>.",
        "I work on <b>AI for computational neuroscience and healthcare</b>: multimodal learning for neuroimaging, large language models for diagnosing neurological disease, and intelligent clinical decision support. My aim is trustworthy AI that can be used in the clinic to improve patient outcomes.",
        "I also collaborate with <b>Far Eastern Memorial Hospital (FEMH)</b> in Taiwan, working with its vice president, <a href='https://www.nycu.edu.tw/ihha/ch/app/artwebsite/view?module=artwebsite&id=20083&serno=c38d089c-49f3-44ee-81e3-75d6f4364819'>Dr. Fang-Ming Hung</a>."
      ],
      quote: "Help people live healthier lives, free from the burden of disease.",
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com.tw/citations?hl=zh-TW&user=J8AfVeoAAAAJ&view_op=list_works&sortby=pubdate" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/jun-en-ding-3b9b711bb/" },
        { label: "Twitter", url: "https://twitter.com/CYh4lhDXrLDakuk" },
        { label: "Facebook", url: "https://www.facebook.com/profile.php?id=100000225108892" }
      ] },

    { type: "publications", id: "publications", nav: "Publications", title: "Publications",
      /* 論文依主題分組；每篇論文的 topic 對應這裡的 id。icon 可用 "network"、"chat"、"scan" */
      topics: [
        { id: "brain", icon: "network", title: "Neuroimaging and Brain Networks" },
        { id: "llm", icon: "chat", title: "Language Models for Healthcare" },
        { id: "imaging", icon: "scan", title: "Medical Image Analysis" }
      ],
      news: [
        ["08/2026", "EMNLP 2026 System Demonstration", "", 1],
        ["08/2026", "Nature Communications Medicine", "IF 7.4", 1],
        ["08/2026", "IEEE Transactions on Automation Science and Engineering", "IF 7.9", 1],
        ["07/2026", "COLM'26", "acceptance rate 29%", 1],
        ["06/2026", "MICCAI'26", "acceptance rate 28%, 1,211/4,402", 1],
        ["04/2026", "IEEE Transactions on Artificial Intelligence", "", 1],
        ["03/2026", "ESWA Journal", "IF 9.4", 1],
        ["09/2025", "NeurIPS'25 Workshop GenAI4Health", "average rating 6.00, min 6, max 6"],
        ["08/2025", "EMNLP'25 Findings", "acceptance rate 17.35%"],
        ["05/2025", "ACL'25 Industry Track", "acceptance rate 25.1%, average rating 7.00, min 6, max 8"],
        ["05/2025", "ICML'25", "acceptance rate 26.9%, 3,260/12,107"],
        ["03/2025", "JMIR", "IF 5.8"],
        ["02/2025", "AAAI'25 AISI", ""],
        ["09/2024", "IEEE JBHI", "IF 7.021"],
        ["08/2024", "Scientific Reports", "IF 4.6"],
        ["07/2024", "CIKM'24", "short paper, acceptance rate 27%"],
        ["07/2024", "CIKM'24", "demo paper"],
        ["04/2024", "CVPR'24 MMFM Workshop", "poster"],
        ["02/2024", "ISBI'24", "oral presentation"],
        ["02/2023", "AAAI'23", "student abstract"],
        ["05/2021", "MIUA 2021", "oral paper"],
        ["04/2021", "SIGIR 2021", "short paper"]
      ],
      items: [
        { topic: "brain", title: "DynFS-MoE: Dynamic Functional-Structural Mixture-of-Experts for Post-Traumatic Epilepsy Diagnosis",
          authors: "Jun-En Ding, Spencer Chen, Henry Noren, Daniel Valdivia, Christine Yohn, Suhina Patel, Taylor Zink, Hai Sun, Feng Liu",
          venue: "MICCAI 2026", image: "29409_623040.png", links: [{ label: "Paper", url: "https://arxiv.org/pdf/2606.16203" }] },
        { topic: "brain", title: "Variational Mixture of Graph Neural Experts for Alzheimer's Disease Biomarker Recognition in EEG Brain Networks",
          authors: "Jun-En Ding, Anna Zilverstand, Shihao Yang, Albert Chih-Chieh Yang, Feng Liu",
          venue: "IEEE Transactions on Automation Science and Engineering", image: "772369_115100.png", links: [{ label: "Paper", url: "https://arxiv.org/pdf/2510.11917" }] },
        { topic: "llm", title: "RPRO: Ranked Preference Reinforcement Optimization for Enhancing Medical QA and Diagnostic Reasoning",
          authors: "Chia-Hsuan Hsu, Jun-En Ding, Hsin-Ling Hsu, Feng Liu, Fang-Ming Hung",
          venue: "NeurIPS 2025 Workshop GenAI4Health", image: "813092_103041.png", links: [{ label: "Paper", url: "https://arxiv.org/pdf/2509.00974" }] },
        { topic: "llm", title: "MedPlan: A Two-Stage RAG-Based System for Personalized Medical Plan Generation",
          authors: "Hsin-Ling Hsu, Cong-Tinh Dao, Luning Wang, Zitao Shuai, Thao Nguyen Minh Phan, Jun-En Ding, Chun-Chieh Liao, Pengfei Hu, Xiaoxue Han, Chih-Ho Hsu, Dongsheng Luo, Wen-Chih Peng, Feng Liu, Fang-Ming Hung, Chenwei Wu",
          venue: "ACL 2025", image: "363722_89185.png", links: [{ label: "Paper", url: "https://arxiv.org/abs/2503.17900" }] },
        { topic: "brain", title: "NeuroTree: Hierarchical Functional Brain Pathway Decoding for Mental Health Disorders",
          authors: "Jun-En Ding, Dongsheng Luo, Anna Zilverstand, Feng Liu",
          venue: "ICML 2025", image: "375763_543433.png",
          links: [{ label: "Paper", url: "https://arxiv.org/abs/2502.18786" }, { label: "Code", url: "https://github.com/Ding1119/NeuroTree" }, { label: "Poster", url: "https://icml.cc/media/PosterPDFs/ICML%202025/44671.png?t=1751590198.6550772" }] },
        { topic: "imaging", title: "Enhancing Multimodal Medical Image Classification through Cross-Graph Modal Contrastive Learning",
          authors: "Jun-En Ding, Chien-Chin Hsu, Chi-Hsiang Chu, Shuqiang Wang, Feng Liu",
          venue: "Expert Systems with Applications (ESWA)", image: "424888_866947.png", links: [{ label: "Paper", url: "https://arxiv.org/pdf/2410.17494" }] },
        { topic: "llm", title: "Clinical Value of ChatGPT for Epilepsy Presurgical Decision-Making: Systematic Evaluation of Seizure Semiology Interpretation",
          authors: "Yaxi Luo, Meng Jiao, Neel Fotedar, Jun-En Ding, Ioannis Karakis, Vikram R Rao, Melissa Asmar, Xiaochen Xian, Orwa Aboud, Yuxin Wen, Jack J Lin, Fang-Ming Hung, Hai Sun, Felix Rosenow, Feng Liu",
          venue: "Journal of Medical Internet Research (JMIR)", image: "656411_234713.gif", links: [{ label: "Paper", url: "https://www.jmir.org/2025/1/e69173/" }] },
        { topic: "brain", title: "Spatial Craving Patterns in Marijuana Users: Insights from fMRI Brain Connectivity Analysis with High-Order Graph Attention Neural Networks",
          authors: "Jun-En Ding, Shihao Yang, Anna Zilverstand, Kaustubh R. Kulkarni, Xiaosi Gu, Feng Liu",
          venue: "Journal of Biomedical and Health Informatics (JBHI)", image: "693500_785222.png", links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/10694804" }] },
        { topic: "llm", title: "MEDFuse: Multimodal EHR Data Fusion with Masked Lab-Test Modeling and Large Language Models",
          authors: "Thao Minh Nguyen Phan, Cong-Tinh Dao, Chenwei Wu, Jian-Zhe Wang, Shun Liu, Jun-En Ding, David Restrepo, Feng Liu, Fang-Ming Hung, Wen-Chih Peng",
          venue: "CIKM 2024", image: "72985_392290.png", links: [{ label: "Paper", url: "https://arxiv.org/pdf/2407.12309" }] },
        { topic: "llm", title: "Large Language Multimodal Models for New-Onset Type 2 Diabetes Prediction using Five-Year Cohort Electronic Health Records",
          authors: "Jun-En Ding, Phan Nguyen Minh Thao, Wen-Chih Peng, Jian-Zhe Wang, Chun-Cheng Chug, Min-Chen Hsieh, Yun-Chien Tseng, Ling Chen, Dongsheng Luo, Chi-Te Wang, Fang-Ming Hung",
          venue: "Scientific Reports", image: "608727_397585.png", links: [{ label: "Paper", url: "https://www.nature.com/articles/s41598-024-71020-2" }] },
        { topic: "imaging", title: "Dopamine Transporter SPECT Image Classification for Neurodegenerative Parkinsonism via Diffusion Maps and Machine Learning Classifiers",
          authors: "Jun-En Ding, Chi-Hsiang Chu, Mong-Na Lo Huang, Chien-Ching Hsu",
          venue: "MIUA 2021", image: "228567_484116.png", links: [{ label: "arXiv", url: "https://arxiv.org/abs/2104.02066" }, { label: "Springer", url: "https://link.springer.com/chapter/10.1007/978-3-030-80432-9_29" }] }
      ] },

    { type: "list", id: "education", nav: "Education", title: "Education", width: 460, groups: [
      { items: ["<b>PhD, Systems Engineering</b><br>Stevens Institute of Technology, USA<br>2023 to 2026", "<b>MS, Applied Mathematics</b><br>National Sun Yat-sen University, Taiwan<br>2018 to 2020"] } ] },

    /* 沒有 nav 的區塊不會出現在上方，會歸在前一個子標題底下 */
    { type: "cards", id: "work-experience", title: "Work experience", items: [
      { image: "723886_7758.png", title: "Research Assistant, National Yang Ming Chiao Tung University", date: "",
        text: "Worked with <a href='https://www.nycu.edu.tw/ihha/en/app/artwebsite/view?module=artwebsite&id=20112&serno=8ea40177-90be-43a5-a4d0-d26f6d6a6e3a'>Dr. Ling Chen</a> at the <a href='https://www.nycu.edu.tw/ihha/en/index'>Institute of Hospital and Health Care Administration</a> in Taipei on AI algorithms for CT and MRI, together with Far Eastern Memorial Hospital." },
      { image: "80237_874564.png", title: "Research Assistant, Academia Sinica", date: "",
        text: "Worked with <a href='https://homepage.citi.sinica.edu.tw/pages/cjwang/index_en.html'>Dr. Chuan-Ju Wang</a> at the <a href='https://www.citi.sinica.edu.tw/main'>Research Center for Information Technology Innovation</a>, Taiwan." },
      { image: "798106_86261.png", title: "Intern, Wellgen Medical Co., Ltd.", date: "",
        text: "A company founded in 2016 that detects disease from microscope images, pairing an automated microscope with cloud-based AI analysis." } ] },

    { type: "cards", id: "research-project", title: "Research projects", items: [
      { image: "220409_118914.jpeg", title: "Rutgers Health, Rutgers Robert Wood Johnson Medical School", date: "2025 to present",
        text: "With <a href='https://sites.rutgers.edu/neurological-surgery/people/hai-sun-md-phd/'>Dr. Hai Sun</a>: multimodal brain injury research that uses diffusion and functional MRI to study changes in brain network structure." },
      { image: "844247_146392.png", title: "Far Eastern Memorial Hospital, AI Research Team Lead", date: "03/2023 to present",
        text: "A deep learning platform that predicts disease risk from electronic medical records." },
      { image: "142952_319410.png", title: "E.SUN Bank recommendation system", date: "01/2022 to 12/2022", text: "" },
      { image: "595480_72765.png", title: "Intern", date: "06/2018 to 12/2018", text: "" },
      { image: "299241_521098.png", title: "Asset Prices Effect of Monetary Policy and its Sectoral Difference", date: "", text: "" } ] },

    /* 每個會議都有自己的照片子網頁，網址是 # 加上 id，例如 #icml-2025。
       總覽和子網頁的照片都會自動輪播。任何一張都可以換成 "media/xxx.mp4" */
    { type: "conferences", id: "conferences", nav: "Conferences", title: "Conferences", events: [
      { id: "ieee-brain", name: "IEEE Brain", place: "2026", title: "2026 IEEE Brain Discovery & Neurotechnology Workshop",
        photos: ["117261_491739.jpeg", "801045_647324.jpeg", "947199_565975.jpeg", "699107_959919.jpeg", "486203_567763.jpeg", "278063_127444.jpeg"] },
      { id: "nih-invited-talk", name: "NIH Invited Talk", place: "June 2026", title: "NIH Curing the Epilepsies 2026: New Horizons",
        photos: ["556256_306289.jpeg", "924032_358594.jpeg", "21750_844775.jpeg", "215611_86425.jpeg", "111768_632288.jpeg", "813244_267060.png"] },
      { id: "neurips-2025-genai4health", name: "NeurIPS 2025 GenAI4Health", place: "San Diego, CA", title: "NeurIPS 2025 GenAI4Health (San Diego, CA)",
        photos: ["603799_46440.jpeg", "119880_26178.jpeg", "514491_570493.jpeg", "479802_177916.jpeg", "919682_923453.jpeg", "957761_304203.jpeg"] },
      { id: "taiwan-national-innovation-award", name: "Taiwan National Innovation Award", place: "2025", title: "The 22nd Taiwan National Innovation Award, 2025",
        photos: ["185733_59242.jpeg", "20917_631292.jpeg", "200735_265352.jpeg", "865619_641875.jpeg", "842892_163501.jpeg"] },
      { id: "icml-2025", name: "ICML 2025", place: "Vancouver, BC", title: "ICML 2025 (Vancouver, BC)",
        photos: ["103883_76412.jpeg", "539310_46360.jpeg", "107896_214296.jpeg", "596110_829264.jpeg", "448718_887397.jpeg", "496142_44.jpeg", "132661_599855.jpeg", "322221_941448.jpeg", "884525_605062.jpeg", "724637_562930.jpeg"] },
      { id: "cvpr-2024", name: "CVPR 2024", place: "Seattle, USA", title: "CVPR 2024 (Seattle, USA)",
        photos: ["611907_637949.jpeg", "582752_451444.jpeg", "531274_725639.jpeg", "121476_389637.jpeg", "868180_18653.jpeg"] },
      { id: "isbi-2024", name: "ISBI 2024", place: "Greece", title: "IEEE International Symposium on Biomedical Imaging (Greece)",
        photos: ["311799_578003.jpeg", "648294_841052.jpeg", "472823_267228.jpeg", "797404_58600.jpeg", "33877_768822.jpeg", "600559_741018.jpeg"] },
      { id: "aaai-2023", name: "AAAI 2023", place: "Washington DC", title: "The 37th AAAI Conference on Artificial Intelligence (Washington DC)",
        photos: ["975112_852252.jpeg", "636640_756442.jpeg", "600601_64038.jpeg", "198651_434816.jpeg", "172869_836732.jpeg", "9222_886421.jpeg", "267693_714677.jpeg", "657171_452829.jpeg"] },
      { id: "workshop-on-statistics", name: "Workshop on Statistics", place: "Taiwan", title: "The 28th Joint National Sun Yat-sen University and National University of Kaohsiung Workshop on Statistics",
        photos: ["796572_422046.jpeg", "751789_219476.jpeg", "140344_910949.jpeg", "926075_252262.jpeg", "42726_955905.jpeg"] } ] },

    { type: "list", id: "invited-talks", nav: "Invited Talks", title: "Invited talks", width: 440, groups: [
      { items: ["<b>NIH Curing the Epilepsies 2026: New Horizons</b><br>June 8 to 10, 2026"] } ] },

    { type: "list", id: "awards", nav: "Awards", title: "Awards", width: 480, tone: "yellow", groups: [
      { items: ["<b>The 22nd Taiwan National Innovation Award</b><br>Academic R&amp;D Category, 2025<br>Awardees: Hsin-Ling Hsu, Jun-En Ding, Fang-Ming Hung<br><a href='https://innoaward.taiwan-healthcare.org/photo_detail.php?REFDOCID=0t7iak34i447jmv1&REFDOCID=0t7iak34i447jmv1'>News link</a>"] } ] },

    { type: "list", id: "services-and-teaching", nav: "Services and Teaching", title: "Services and teaching", width: 980, groups: [
      { title: "Conference reviewer", items: ["ICLR 2024 to 2026, NeurIPS 2026, KDD 2026 (AI for Sciences Track), AAAI 2026, MICCAI 2024 to 2025, ISBI 2025, ML4H 2024 to 2026"] },
      { title: "Journal reviewer", items: ["Medical Image Analysis, Epilepsy &amp; Behavior, Neurocomputing, Informatics in Medicine Unlocked, Journal of Medical Internet Research, Journal of Biomedical Informatics, Knowledge-Based Systems, IEEE Transactions on Instrumentation and Measurement, IEEE Transactions on Automation Science and Engineering"] },
      { title: "High school research mentor", items: ["<a href='https://www.wesef.org/'>Westchester Science and Engineering Fair</a>, 2026, 4th Place Award. Student: <a href='https://www.linkedin.com/in/mollie-aisner-840602397/'>Mollie Aisner</a>", "<a href='https://www.openbiolab.org/'>Harvard Undergraduate OpenBio Laboratory</a>. Students: <a href='https://www.linkedin.com/in/haramrit-bal-4669152a6/'>Haramrit Bal</a> (2025), <a href='https://www.linkedin.com/in/pratham-uchila-1a323525a/'>Pratham Uchila</a> (2026)"] },
      { title: "Graduate teaching assistant", items: ["Deep learning and machine learning (graduate, Institute of Communications Engineering), 2019 to 2020", "Statistics (undergraduate), 09/2017 to 06/2019", "Calculus (undergraduate), 09/2017 to 06/2018", "Economics (undergraduate), 09/2017 to 06/2018"] } ] }
  ]
};
