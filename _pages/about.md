---
layout: profile
permalink: /
redirect_from:
  - /about/
  - /about.html
description: "Qianshan Wei's research at CASIA on multimodal large language models, AI agents, and trustworthy AI."
updated: December 2026
reviewing: "CVPR, ICCV, ECCV, ICML, NeurIPS, ICLR, AAAI, ACL, EMNLP"

# Entries with figures use the illustrated layout. Use lead and last_author for the authorship filters.
papers:
  - id: "thymev2"
    venue: "ICLR 2027"
    title: "ThymeV2: Unified Long-Horizon Visual Exploration across Images and Videos"
    authors: "Qianshan Wei, Mingqi Gao, Xiangyu Zeng, Xueliang Yang, Jiaming Wang, Yaochen Wang, Wei Chen, Yi Yu, Qi Li, YiFan Zhang, Tieniu Tan"
    role: "First author"
    figure: "assets/thymev2.png"
    alt: "ThymeV2 results on six image perception benchmarks and average score by model size"
    blurb: "The accepted image-only model revisits regions of interest and keeps useful observations in memory as it explores. Our forthcoming extension also covers video."
    lead: true

  - id: "opcr"
    venue: "AAAI 2027"
    title: "Learning to Resist Poisoned Memories: An Empirical Analysis"
    authors: "Qianshan Wei, Zheming Zhang, Zechen Li, Jiaming Wang, Xueliang Yang, Chunzheng Zhu, Ziqi Zhou, Kai Ruan, Jiaming He, Hanwei Zhu, Qixin Zhang, Yi Yu, Qi Li"
    role: "First author"
    figure: "assets/opcr.png"
    alt: "On-Policy Counterfactual Reflection training and how an agent handles a poisoned memory after training"
    blurb: "Can an agent learn when to distrust its own memories? We train it to recognize misleading evidence, without adding an extra model call at inference."
    lead: true

  - id: "open-mmunlearning"
    venue: "ICLR 2027"
    title: "Open-MMUnlearning: Unifying Methods and Evaluation for MLLM Unlearning"
    authors: "Junkai Chen, Yuhao He, Qianshan Wei, Junxiang You, Jingwen Shao, Junkai Lin, Zhongkai Yue, Xiaotian Ye, Zhengbo Jiao, Jiali Cheng, Zhijie Deng, Kening Zheng, Ruiqi Liu, Hadi Amiri, Yi Yu, Zhenan Sun, Qi Li, Ka-Ho Chow, Sijia Liu, Liang Wang, Jiaqi Li, Shu Wu"
    role: "Project lead & corresponding author"
    paper: "https://arxiv.org/abs/2610.10358"
    project: "https://open-mmunlearning.github.io/"
    figure: "assets/open-mmunlearning.png"
    alt: "Open-MMUnlearning workflow from data preparation and model loading to unlearning and evaluation"
    blurb: "We bring 12 unlearning methods and five benchmarks into one framework to test what models forget, what they retain, and whether forgotten knowledge can resurface."

  - id: "amemguard"
    venue: "ICML 2026"
    title: "A-MemGuard: A Proactive Defense Framework for LLM-Based Agent Memory"
    authors: "Qianshan Wei, Tengchao Yang, Yaochen Wang, Xinfeng Li, Lijun Li, Zhenfei Yin, Yi Zhan, Thorsten Holz, Zhiqiang Lin, XiaoFeng Wang"
    role: "First author"
    paper: "https://arxiv.org/abs/2510.02373"
    figure: "images/paper_previews/amemguard.png"
    alt: "An overview of A-MemGuard and its defenses for agent memory"
    press: "https://mp.weixin.qq.com/s/ZRLnTkTDYXpQktwUkD92EQ"
    blurb: "A-MemGuard checks how retrieved memories influence an agent’s decisions and records lessons from suspicious experiences to help prevent future mistakes."
    lead: true
    cited: "qjMakFHDy7sC"

  - id: "agentic-mme"
    venue: "arXiv 2026"
    title: "Agentic-MME: What Agentic Capability Really Brings to Multimodal Intelligence?"
    authors: "Qianshan Wei, Yishan Yang, Siyi Wang, Jinglin Chen, Binyu Wang, Jiaming Wang, Shuang Chen, Zechen Li, Yang Shi, Yuqi Tang, Weining Wang, Yi Yu, Chaoyou Fu, Qi Li, Yi-Fan Zhang"
    role: "First author"
    paper: "https://arxiv.org/abs/2604.03016"
    project: "https://agenticmme.github.io/"
    lead: true
    figure: "assets/agentic-mme.png"
    alt: "Examples of visual exploration and web search in Agentic-MME tasks"
    blurb: "We follow agents through 418 tasks, checking how they combine visual tools with web search at more than 2,000 intermediate steps."
    is_preprint: true

  - id: "siu"
    venue: "NeurIPS 2024"
    title: "Single Image Unlearning: Efficient Machine Unlearning in Multimodal Large Language Models"
    authors: "Jiaqi Li, Qianshan Wei, Chuanyi Zhang, Guilin Qi, Miaozeng Du, Yongrui Chen, Sheng Bi, Fan Liu"
    role: "Co-first author"
    paper: "https://proceedings.neurips.cc/paper_files/paper/2024/hash/3e53d82a1113e3d240059a9195668edc-Abstract-Conference.html"
    lead: true
    figure: "images/paper_previews/nips2024.png"
    alt: "Single Image Unlearning approach for removing a visual concept from a multimodal model"
    blurb: "How much data does it take to forget a visual concept? We show how to remove a model’s recognition of a concept using a single image and a few fine-tuning steps."
    cited: "Y0pCki6q_DkC"

  - id: "dual-priv"
    venue: "arXiv 2025"
    title: "Dual-Priv Pruning: Efficient Differential Private Fine-Tuning in Multimodal Large Language Models"
    authors: "Qianshan Wei, Jiaqi Li, Zihan You, Yi Zhan, Kecen Li, Jialin Wu, Xinfeng Li, Hengjun Liu, Yi Yu, Bin Cao, Yiwen Xu, Yang Liu, Guilin Qi"
    role: "First author"
    paper: "https://arxiv.org/abs/2506.07077"
    figure: "images/paper_previews/dual_priv.png"
    alt: "Dual-Priv Pruning removes redundant visual tokens and selects gradient updates during private fine-tuning."
    blurb: "We prune visual tokens and gradient updates to reduce the memory needed to fine-tune multimodal models with differential privacy."
    review_scores:
      - {venue: "NeurIPS 2025", scores: "5/4/4/4"}
      - {venue: "ICLR 2026", scores: "8/6/6/4"}
      - {venue: "ICML 2026", scores: "5/4/4/4"}
    note: "The paper hasn’t been accepted yet. We’re still looking for the right venue, and the preprint is available on arXiv."
    lead: true
    is_preprint: true

  - id: "onestreamer"
    venue: "ICLR 2027"
    title: "OneStreamer: Unifying Perception, Memory, and Proactive Response in Streaming Video Interaction"
    authors: "Xiangyu Zeng, Yuandong Yang, Zhiqiu Zhang, Yuhan Zhu, Xinhao Li, Qingyi Si, Dingyu Yao, Changlian Ma, Haoran Chen, Xinyu Chen, Yansong Shi, Junhao Zhou, Yifei Li, Jun Zhang, Chuanyu Qin, Chenxu Yang, Xinlei Yu, Kun Ouyang, Yuchen Shao, Qianshan Wei, Changhai Zhou, Jun Gao, Jiaqi Wang, Limin Wang"
    paper: "https://arxiv.org/abs/2610.01762"
    project: "https://mcg-nju.github.io/OneStreamer/"

  - id: "language2drive"
    venue: "ICLR 2027"
    title: "Language2Drive: Do Vision-Language-Action Models Really Follow the Instructions in Autonomous Driving?"
    authors: "Zihan You, Zehua Fan, Wenqi Lyu, Aoqi Wang, Ni Wang, Yifei Yang, Linge Zhao, Huan Li, Sining Ang, Yuguang Yang, Jueyu Chen, Xiangyu Li, Qianshan Wei, Jieyuan Pei, Yuxin Wang, Zhiwen Chen, Jiaqi Li, Wenxuan Song, Yanyuan Qiao, Benjin Zhu, Haoang Li, Yan Wang"
    paper: "https://arxiv.org/abs/2610.16634"

  - id: "c-bench"
    venue: "AAAI 2027"
    title: "C-Bench: State-Conditional Rubric Compliance for Agent Trajectory Auditing"
    authors: "Chunzheng Zhu, Lei Tian, Yijun Wang, Lei Zhao, Qianshan Wei, Jiawei Hu, Jianxin Lin"
    paper: "https://arxiv.org/pdf/2612.25888"

  - id: "efficient-agents"
    venue: "ACM CSUR 2026"
    title: "Toward Efficient Agents: Memory, Tool Learning, and Planning"
    authors: "Xiaofang Yang, Lijun Li, Heng Zhou, Tong Zhu, Xiaoye Qu, Yuchen Fan, Qianshan Wei, Rui Ye, Li Kang, Yiran Qin, Daizong Liu, Qi Li, Ning Ding, Siheng Chen, Jing Shao"
    paper: "https://arxiv.org/abs/2601.14192"
    project: "https://efficient-agents.github.io/"
    preview: "efficient_agents"

  - id: "cluetracer"
    venue: "EMNLP 2026"
    title: "ClueTracer: Question-to-Vision Clue Tracing for Training-Free Hallucination Suppression in Multimodal Reasoning"
    authors: "Gongli Xi, Kun Wang, Zeming Gao, Huahui Yi, Haolang Lu, Qianshan Wei, Ye Tian, Wendong Wang"
    paper: "https://aclanthology.org/2026.emnlp-main.1556/"
    distinction: "Oral"

  - id: "viewsafe"
    venue: "MMAsia 2026"
    title: "ViewSafe: Benchmarking Viewpoint-Robust Safety Reasoning in Multimodal Models"
    authors: "Zechen Li, Qianshan Wei, Qixin Zhang"
    paper: "https://doi.org/10.1145/3862739.3863371"

  - id: "spike"
    venue: "ICLR 2026"
    title: "Time Is All It Takes: Spike-Retiming Attacks on Event-Driven Spiking Neural Networks"
    authors: "Yi Yu, Qixin Zhang, Shuhan Ye, Xun Lin, Qianshan Wei, Kun Wang, Wenhan Yang, Dacheng Tao, Xudong Jiang"
    paper: "https://arxiv.org/abs/2602.03284"
    preview: "iclr2026"

  - id: "scu"
    venue: "AAAI 2026"
    title: "Forget What Has Seen: Selective Concept Unlearning in Segmentation Foundation Models"
    role: "Last author"
    last_author: true
    authors: "Miaozeng Du, Jiaqi Li, Sirui Pan, Yi Zhan, Guilin Qi, Yuxin Zhang, Rihui Jin, Yinjia Shu, Qianshan Wei"
    paper: "https://doi.org/10.1609/aaai.v40i25.39233"
    preview: "aaai2026"

  - id: "motionlib"
    venue: "ICML 2025"
    title: "Scaling Large Motion Models with Million-Level Human Motions"
    authors: "Ye Wang, Sipeng Zheng, Bin Cao, Qianshan Wei, Weishuai Zeng, Qin Jin, Zongqing Lu"
    paper: "https://proceedings.mlr.press/v267/wang25fb.html"
    project: "https://beingbeyond.github.io/Being-M0/"
    press: "https://mp.weixin.qq.com/s/UpbqK__jwXdAptP-eE2Uug"
    preview: "icml2025"

  - id: "motionctrl"
    venue: "ICCV 2025"
    title: "MotionCtrl: A Real-time Controllable Vision-Language-Motion Model"
    authors: "Bin Cao, Sipeng Zheng, Ye Wang, Lujie Xia, Qianshan Wei, Qin Jin, Jing Liu, Zongqing Lu"
    paper: "https://openaccess.thecvf.com/content/ICCV2025/html/Cao_MotionCtrl_A_Real-time_Controllable_Vision-Language-Motion_Model_ICCV_2025_paper.html"
    project: "https://beingbeyond.github.io/Being-M0.5/"
    preprint: "https://arxiv.org/abs/2508.07863"
    preview: "iccv2025"

  - id: "fttp"
    venue: "ACL 2025"
    title: "Forget the Token and Pixel: Rethinking Gradient Ascent for Concept Unlearning in Multimodal Generative Models"
    authors: "Jiaqi Li, Chuanyi Zhang, Miaozeng Du, Hui Zhang, Yongrui Chen, Qianshan Wei, Junfeng Fang, Ruipeng Wang, Sheng Bi, Guilin Qi"
    paper: "https://aclanthology.org/2025.findings-acl.630/"
    preview: "acl2025"

  - id: "space"
    venue: "arXiv 2026"
    title: "SPACE: Source-free Proxy Anchor Concept Erasure for MLLMs"
    authors: "Zhijing Zhang, Jiaqi Ding, Qianshan Wei, Nan Zhou, Jiaqi Li, Yongliang Wu, Tongxin Zhu, Xiaolin Fang"
    role: "Co-first author"
    paper: "https://arxiv.org/abs/2606.09868"
    lead: true
    is_preprint: true

  - id: "reframe"
    venue: "arXiv 2026"
    title: "Reframe: Observation-Aligned Multi-Teacher On-Policy Distillation for Agentic Visual Reasoning"
    role: "Last author"
    last_author: true
    authors: "Haozhi Yuan, Handong Li, Yifan Zhang, Qianshan Wei"
    paper: "https://arxiv.org/abs/2611.12886"
    is_preprint: true

  - id: "searcheyes"
    venue: "arXiv 2026"
    title: "SearchEyes: Towards Frontier Multimodal Deep Search Intelligence via Search World Simulation"
    authors: "Zhengbo Jiao, Yiming Cheng, Yilei Jiang, Kaituo Feng, Rui Huang, Tianyi Jiang, Juanxi Tian, Jiapeng Li, Qunzhong Wang, Tailai Chen, Qianshan Wei, Chuan Xiao, Shanyu Rong, Yangfu Li, Yanhan Zhou, Yunpu Ma, Yifan Zhang, Xiangyu Yue"
    paper: "https://arxiv.org/abs/2607.05943"
    is_preprint: true

  - id: "doomed"
    venue: "arXiv 2026"
    title: "Doomed from the Start: Early Abort of LLM Agent Episodes via a Recall-Controlled Probe Cascade"
    authors: "Kai Ruan, Zihe Huang, Ziqi Zhou, Qianshan Wei, Jinghao Lin, Xuan Wang, Hao Sun"
    paper: "https://arxiv.org/abs/2607.06503"
    is_preprint: true

  - id: "backdoors"
    venue: "arXiv 2026"
    title: "As Student Rollouts Continue, Visual Backdoors Keep Growing"
    authors: "Zane Fu, Yanzhao Zheng, Jinze Liu, Ziting Qin, Qianshan Wei, Jihuai Zhu, Yipeng Yu, Baohua Dong, Hangcheng Zhu, Ruohui Huang"
    paper: "https://arxiv.org/abs/2611.22446"
    is_preprint: true

  - id: "distillation"
    venue: "arXiv 2026"
    title: "On-policy distillation as a Backdoor Propagation Channel"
    authors: "Zane Fu, Yanzhao Zheng, Ziting Qin, Qianshan Wei, Yi Yu, Gongli Xi, Jihuai Zhu, Baohua Dong, Hangcheng Zhu, Ruohui Huang, Gang Yu"
    paper: "https://arxiv.org/abs/2611.19207"
    is_preprint: true

  - id: "long-horizon"
    venue: "arXiv 2026"
    title: "Long-Horizon RL Needs Muon"
    authors: "Kai Ruan, Jinghao Lin, Tao Chen, Ziqi Zhou, Qianshan Wei, Zihe Huang"
    paper: "https://arxiv.org/abs/2610.20256"
    is_preprint: true

  - id: "spo"
    venue: "arXiv 2026"
    title: "SPO++: Stream-Aligned Policy Optimization for Asynchronous Agentic RL"
    authors: "Kai Ruan, Jinghao Lin, Qianshan Wei, Ziqi Zhou, Zihe Huang"
    paper: "https://arxiv.org/abs/2608.24870"
    is_preprint: true

  - id: "muon"
    venue: "arXiv 2026"
    title: "When Does Muon Help Agentic Reinforcement Learning?"
    authors: "Kai Ruan, Jinghao Lin, Zihe Huang, Ziqi Zhou, Qianshan Wei, Xuan Wang, Hao Sun"
    paper: "https://arxiv.org/abs/2607.16169"
    is_preprint: true

  - id: "clinical"
    venue: "arXiv 2026"
    title: "The Path to Self-Evolving Clinical Systems: Scaling Medical Agents from Assistance to Autonomy"
    authors: "Chunzheng Zhu, Lei Tian, Bohan Tan, Ziqi Zhou, Yuxuan Sun, Yijun Wang, Chengchao Lv, Yilin Wen, Yijun He, Jinghao Lin, Yihang Chen, Chee Wei Tan, Qianshan Wei, Lei Zhao, Bin Pu, Kenli Li, Yuan Xue, Jianxin Lin"
    paper: "https://arxiv.org/abs/2607.11175"
    is_preprint: true
---
<section class="hero" aria-labelledby="name">
  <div class="bio">
    <h1 id="name">Hi, I’m <span>Qianshan Wei</span>!</h1>
    <p>I’m a Ph.D. student at the <strong>Institute of Automation, Chinese Academy of Sciences (CASIA)</strong>, advised by Prof. <a href="https://people.ucas.ac.cn/~tantieniu">Tieniu Tan</a>. I earned my B.Eng. in Computer Science and Engineering at <strong>Southeast University</strong>.</p>
    <p>I work on <strong>multimodal LLMs</strong>, <strong>agentic AI</strong>, and <strong>trustworthy AI</strong>. I have extensive hands-on experience building training datasets and post-training multimodal models. I also collaborate with researchers at several frontier AI labs.</p>
    <p>Outside the lab, I enjoy Chinese metaphysics, especially <span style="white-space:nowrap">BaZi (<span lang="zh-Hans">八字</span>)</span> and <span style="white-space:nowrap">Zi Wei Dou Shu (<span lang="zh-Hans">紫微斗数</span>)</span>. I’m fascinated by causality, too. My least rigorous example? <span lang="zh-Hans" style="white-space:nowrap">抖音是因，红果是果。</span> Douyin is the cause (<i>yīn</i>), Hongguo the effect (<i>guǒ</i>).</p>
    <p class="invite">I’m always happy to discuss research and new collaborations!</p>
    <div class="contact" role="group" aria-label="Contact">
      <a href="mailto:{{ site.author.email }}" title="Get in touch"><svg><use href="#mail"/></svg><span class="email">{{ site.author.email }}</span><span class="mobile-contact">Get in touch</span></a>
      <a href="{{ site.author.googlescholar }}"><svg><use href="#cap"/></svg>Google Scholar</a>
    </div>
    <p id="-professional-service" style="margin-top:16px; color:var(--muted); font-size:.88em"><strong>Reviewing</strong> &nbsp;{{ page.reviewing | escape }}</p>
  </div>
  <img class="mascot" src="/assets/taoist.jpg?v=cloud" width="1402" height="1122" fetchpriority="high" alt="A little Taoist in white and jade robes reads on a cloud, with a gold-trimmed blue ribbon and a crane overhead.">
</section>

<section class="news section" id="-news" aria-labelledby="news-title">
  <h2 id="news-title">News</h2>
  <ol class="timeline">
    <li>
      <time datetime="2026-12-17">Dec 17, 2026</time><span class="event" aria-hidden="true">🏆</span>
      <div>
        <p><strong>Five of our papers were accepted at ICLR 2027!</strong> They include <a href="#onestreamer">OneStreamer</a> and <a href="#language2drive">Language2Drive</a>.</p>
        <p><a href="#thymev2">ThymeV2</a> kept us busy from March through December 2026. We feel lucky that the image-only version was accepted. We’ll share the full version for both images and videos with the community.</p>
        <p>Organizing <a href="#open-mmunlearning">Open-MMUnlearning</a> as project lead brought me back to the topic of my <a href="#siu">first paper</a>. I’m grateful to the multimodal unlearning community for helping me get started.</p>
      </div>
    </li>
    <li>
      <time datetime="2026-12-01">Dec 1, 2026</time><span class="event" aria-hidden="true">🏆</span>
      <p><strong>Two of our papers were accepted at AAAI 2027!</strong> I’m the first author of <a href="#opcr">Learning to Resist Poisoned Memories</a> and a co-author of <a href="#c-bench">C-Bench</a>.</p>
    </li>
    <li>
      <time datetime="2026-11-22">Nov 22, 2026</time><span class="event" aria-hidden="true">🎉</span>
      <p><a href="#amemguard">A-MemGuard</a> passed <strong>100 citations</strong> within a year. This is my first paper to reach that milestone as the first-listed author. Thank you to everyone who read, cited, or built on our work.</p>
    </li>
  </ol>
  <details class="archive">
    <summary>Earlier news <svg><use href="#down"/></svg></summary>
    <ol class="timeline">
      <li><time datetime="2026-10">Oct 2026</time><span class="event" aria-hidden="true">🚀</span><p>We released <a href="#onestreamer">OneStreamer</a> and <a href="#language2drive">Language2Drive</a>, on streaming video and instruction following in autonomous driving.</p></li>
      <li><time datetime="2026-05">May 2026</time><span class="event" aria-hidden="true">🏆</span><p><a href="#amemguard">A-MemGuard</a> was accepted at ICML 2026 and featured in <a href="https://mp.weixin.qq.com/s/ZRLnTkTDYXpQktwUkD92EQ">新智元</a>.</p></li>
      <li><time datetime="2026-04">Apr 2026</time><span class="event" aria-hidden="true">🚀</span><p>We introduced <a href="#agentic-mme">Agentic-MME</a>, a benchmark that checks how agents use visual tools and web search across 418 tasks.</p></li>
      <li><time datetime="2026-03">Mar 2026</time><span class="event" aria-hidden="true">🏆</span><p><a href="#spike">Time Is All It Takes</a> was accepted at ICLR 2026 and <a href="#scu">Forget What Has Seen</a> at AAAI 2026.</p></li>
      <li><time datetime="2026-01">Jan 2026</time><span class="event" aria-hidden="true">📖</span><p>Our survey <a href="#efficient-agents">Toward Efficient Agents</a> is on arXiv.</p></li>
      <li><time datetime="2025-07">Jul 2025</time><span class="event" aria-hidden="true">🏆</span><p><a href="#fttp">Forget the Token and Pixel</a> was accepted at ACL 2025.</p></li>
      <li><time datetime="2025-05">May 2025</time><span class="event" aria-hidden="true">🏆</span><p>Our <a href="#motionlib">motion scaling paper</a> was accepted at ICML 2025 and featured in <a href="https://mp.weixin.qq.com/s/UpbqK__jwXdAptP-eE2Uug">量子位</a>.</p></li>
      <li><time datetime="2025-01">Jan 2025</time><span class="event" aria-hidden="true">🏆</span><p><a href="#motionctrl">MotionCtrl</a> was accepted at ICCV 2025.</p></li>
      <li><time datetime="2024-10">Oct 2024</time><span class="event" aria-hidden="true">🏆</span><p>My first paper, <a href="#siu">Single Image Unlearning</a>, was accepted at NeurIPS 2024.</p></li>
    </ol>
  </details>
</section>
