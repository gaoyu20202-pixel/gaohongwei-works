(function(){'use strict';
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
host.id="paper-studio";document.body.append(host);host.dataset.docked='false';
root.innerHTML="<style>*{box-sizing:border-box}\n:host{--paper:#faf8f2;--ink:#24221e;--light:#706d65;--line:#dcd9cf;--red:#cc4820;--orange:#ec5926;--bar:80px}\nhtml{scroll-behavior:smooth;scroll-padding-top:var(--bar)}\n:host{margin:0;color:var(--ink);background:var(--paper);font:16px/1.6 \"Microsoft YaHei\",\"PingFang SC\",sans-serif}\nmain:after{display:none;content:\"\";position:fixed;inset:0;background:url(assets/grain.svg);opacity:.046;pointer-events:none;z-index:5}\na,button{color:inherit;text-decoration:none;cursor:pointer}\nbutton{background:none;font:inherit;border:none;padding:0}\nbutton,a,.heading,.bar,.actions,nav,.ctas,.row,footer .wrap{display:flex;align-items:center;gap:10px}\nbutton,a{justify-content:center;transition:color .2s,background .22s,transform .24s,box-shadow .24s;min-height:44px}\nbutton:disabled{opacity:.4;pointer-events:none}\nbutton:hover,a:hover{color:var(--red)}\nbutton:active,.btn:active{transform:scale(.97)}\n:focus-visible{outline:3px solid #ca5121;outline-offset:3px}\nsvg,i{height:21px;width:21px;flex:none;display:block}\nh1,h2,h3,p{margin:0}\n.sr,.skip:not(:focus){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}\n.skip:focus{position:fixed;background:white;top:10px;left:15px;z-index:50}\n.wrap{width:min(86%,1280px);margin:auto}\nheader{position:sticky;top:0;z-index:6;background:var(--paper);border-bottom:1px solid var(--line)}\n.bar{height:calc(var(--bar) - 1px);justify-content:space-between}\n.brand{font:bold 25px SimSun,serif;letter-spacing:1px;white-space:nowrap;-webkit-text-stroke:.65px}\n.brand img{width:48px}\nnav{gap:clamp(24px,3.4vw,60px)}\nnav a{position:relative;font-weight:500}\nnav a:after{position:absolute;content:\"\";bottom:0;left:5%;width:90%;height:3px;border-radius:55%;background:var(--orange);transform:scaleX(0) rotate(-4deg);transition:transform .3s}\nnav a.active:after,nav a:hover:after{transform:scaleX(1) rotate(-4deg)}\nnav .active{font-weight:bold}\n.actions{gap:26px;font-size:15px}\n.actions button{gap:7px}\n[data-act=menu]{display:none}\n.btn{border-radius:100px;font-weight:600;padding:0 26px;min-height:50px;gap:12px}\n.btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px #47210b17}\n.dark{background:var(--ink);color:white}\n.dark:hover{background:#48443f;color:white}\n.actions .btn{padding:0 20px;min-height:43px}\n.primary{background:#df4b19;color:white}\n.primary:hover{background:#c83d10;color:white}\n.outline{border:1px solid #a39f95}\n.outline:hover{border-color:var(--ink);color:var(--ink);background:#fff9}\n.cover{display:flex;align-items:center;position:relative;height:clamp(450px,37vw,550px)}\n#home{overflow:hidden;border-bottom:1px solid var(--line)}\n.artist{position:absolute;right:-4%;height:100%;mix-blend-mode:multiply;pointer-events:none;animation:appear 1s both}\n.intro{width:43%;position:relative;z-index:1;mix-blend-mode:multiply}\n.intro>*{animation:rise .76s backwards}\n.eyebrow{font:600 13px Arial;color:var(--red);letter-spacing:3.2px;display:flex;gap:13px;align-items:center}\n.eyebrow:before{content:\"\";width:38px;height:2px;background:currentColor}\nh1{position:relative;width:88%;aspect-ratio:2.61;background:url(assets/art.png) 0 12%/100% auto no-repeat;margin:4% 0 3% -1.7%;animation-delay:.09s!important}\n.seal{position:absolute;top:16%;right:-8%;color:#fffcf3;font:bold clamp(12px,1.11vw,17px)/1.1 KaiTi,serif;background:var(--red);padding:4px 2px;writing-mode:vertical-rl;border-radius:3px;outline:1px solid var(--red);border:1px solid var(--paper);transform:rotate(5deg)}\n.intro p{font-size:clamp(15px,1.24vw,19px);line-height:1.96;letter-spacing:.035em;color:#56524b;animation-delay:.16s}\n.ctas{gap:18px;margin-top:6%;animation-delay:.24s}\n.ctas .primary{gap:21px}\n@keyframes rise{from{opacity:0;transform:translateY(14px)}}\n@keyframes appear{from{opacity:0}}\n#courses,#videos,#gallery{padding:clamp(34px,3.1vw,50px) 0}\n.heading{gap:17px;margin-bottom:23px}\nh2{font:bold clamp(27px,2.16vw,34px)/1.4 SimSun,serif;letter-spacing:1px;-webkit-text-stroke:.65px}\nsmall{font:600 12px/1.4 Arial;color:var(--light);letter-spacing:2px}\n.heading small{margin-top:7px}\n.end{margin-left:auto;font-size:14px;gap:9px;color:#57534d}\n.end svg{height:18px;width:18px}\n.grid,#works{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,1.6vw,28px)}\n.card,.clip,.work{border-radius:15px;overflow:hidden;text-align:left;display:block;position:relative;width:100%}\n.card{--tone:#a84524;background:#f7e3d4;aspect-ratio:1.85;padding:7%;isolation:isolate}\n.card:nth-child(2){background:#dfe8de;--tone:#46604a}\n.card:nth-child(3){background:#e3e8ef;--tone:#49617c}\n.card:hover,.clip:hover,.work:hover{transform:translateY(-3px);box-shadow:0 8px 20px #25200f12;color:var(--ink)}\n.card small{color:var(--tone);display:block;letter-spacing:1.6px}\n.card strong{font:bold clamp(23px,1.85vw,30px) SimSun,serif;display:block;margin:6% 0 2%;-webkit-text-stroke:.5px}\n.card em{font-style:normal;font-size:14px;color:#514f48}\n.round{display:grid;place-items:center;border:1px solid #28221866;width:35px;height:35px;border-radius:50%;margin-top:8%}\n.card:hover .round{background:var(--ink);color:white}\n.drawing{position:absolute;right:0;top:0;height:100%;width:55%;background:url(assets/art.png) 0 100% / 310% auto no-repeat;mix-blend-mode:multiply;transition:transform .45s;pointer-events:none;z-index:-1}\n.card:first-child .drawing{background-position:0 91%;width:53%;background-size:320%;clip-path:polygon(0 0,100% 0,100% 92%,88% 100%,0 100%)}\n.card:nth-child(2) .drawing{background-position:48.5% 98%;width:48%;right:4%;background-size:276%;clip-path:polygon(14% 0,100% 0,100% 100%,0 100%,0 45%,14% 44%)}\n.card:nth-child(3) .drawing{background-position:100% 88%;width:55%;background-size:295%}\n.card:hover .drawing,.work:hover img,.clip:hover img{transform:scale(1.03)}\n#videos{background:#f0eee6}\n.clip{display:flex;justify-content:flex-start;gap:6%;background:var(--paper);padding-right:4%}\n.poster{position:relative;width:41%;flex:none;aspect-ratio: .75;overflow:hidden}\n.poster img,.work img{width:100%;height:100%;object-fit:cover;transition:transform .5s;display:block}\n.poster i{position:absolute;inset:0;margin:auto;display:grid;place-items:center;background:#fffc;width:46px;height:46px;border-radius:50%}\n.clip strong{display:block;margin:12px 0;font-size:clamp(16px,1.31vw,22px)}\n.clip em{font:14px Arial;color:var(--light)}\n#works{grid-template-columns:repeat(4,1fr)}\n.work{aspect-ratio:.87;background:#ece8de}\n.work i{position:absolute;right:16px;bottom:16px;background:#fffdf2;width:37px;height:37px;display:grid;place-items:center;border-radius:50%;opacity:0;transition:opacity .3s}\n.work:hover i,.work:focus-visible i{opacity:1}\nfooter .wrap{justify-content:space-between;border-top:1px solid var(--line);padding:30px 0;font-size:14px;color:var(--light)}\nfooter .brand{font-size:20px}\nfooter img{max-width:35px}\r\nbody:has(dialog[open]){overflow:hidden}\ndialog{border:none;border-radius:20px;background:var(--paper);width:min(92vw,550px);max-width:none;max-height:90dvh;padding:0;color:inherit;overscroll-behavior:contain}\ndialog[open]{animation:rise .25s}\ndialog::backdrop{background:#201f1bdd;backdrop-filter:blur(5px)}\n.top{display:flex;align-items:center;gap:10px;padding:10px 18px;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:2;background:var(--paper)}\n.top h2{font-size:22px;margin-left:6px}\n.tool{width:44px;border-radius:50%;flex:none}\n.tool:hover,.tool.on{background:#e9e4d9}\n.top [data-act=close]{margin-left:auto}\n.list{padding:10px 26px 26px}\n.list button{width:100%;justify-content:flex-start;gap:16px;border-bottom:1px solid var(--line);min-height:62px;padding:8px 0}\n.list button svg{margin-left:auto}\n.list button b{font-size:13px;color:var(--red)}\n.list img{width:45px;height:54px;object-fit:cover}\n.list p{padding:18px 0;color:var(--light)}\n.list .btn{padding:0 24px;min-height:48px}\n.wide{width:min(1060px,94vw)}\n.reader{display:grid;grid-template-columns:56% 44%;height:min(76dvh,780px)}\n.media{min-height:0;background:#e4e1d9;display:grid;grid-template-rows:100%}\n.view,video,.view img{position:relative;width:100%;height:100%;object-fit:contain;min-height:0}\nvideo{background:black}\n.view{cursor:zoom-in}\n.view i{position:absolute;bottom:16px;right:16px;border-radius:50%;background:var(--paper);display:grid;place-items:center;width:44px;height:44px;box-shadow:0 4px 20px #0002}\n.notes{overflow:auto;padding:18px clamp(20px,3vw,42px);display:flex;flex-direction:column}\n.row{justify-content:space-between}\n.notes h3,.setup h3{font-size:17px;margin:22px 0 7px}\n.notes p,.setup p{color:#5d5850;line-height:1.85;font-size:15px}\n.tools{margin-top:auto;padding:28px 0 18px}\n.tools button{flex:1;font-size:15px;gap:7px;padding:0 6px}\n.pager{border-top:1px solid var(--line);padding-top:8px;font-size:14px}\n.saved,.step span{color:var(--red)}\n.saved svg{fill:currentColor}\n.step{min-height:auto;text-align:left;align-items:baseline;justify-content:start;padding:13px 0;border-bottom:1px solid var(--line);flex:none}\n.step span{font:600 14px Consolas,monospace}\n.step p{margin-top:5px;font-size:14px}\n#zoom{width:100vw;height:100dvh;max-height:none;background:#191917;border-radius:0;color:white}\n.zoomtools{display:flex;align-items:center;justify-content:center;gap:24px;height:60px}\n.scroll{height:calc(100% - 60px);overflow:auto;display:grid;align-items:center}\n.scroll img{margin:auto;cursor:grab;display:block}\n#toast{position:fixed;bottom:7%;left:50%;transform:translate(-50%,8px);padding:10px 22px;border-radius:30px;background:#25231ff5;color:white;opacity:0;pointer-events:none;transition:.25s;width:max-content;max-width:90vw;font-size:14px;z-index:12}\n#toast.show{opacity:1;transform:translate(-50%,0)}\n.setup{padding:20px 28px 28px}\n.setup .row{justify-content:start;gap:18px}\n.setup img{width:90px;height:112px;object-fit:contain;background:#e9e5db;border-radius:6px}\nselect{font:inherit;color:inherit;background:transparent;padding:9px 10px;border:1px solid #b6b0a5;border-radius:7px;width:100%;min-width:0}\n.setup label{min-width:0;flex:1}\n.setup label span{display:block;margin-bottom:8px;font-weight:bold}\n.setup .times{display:flex;gap:6px;margin:12px 0 20px}\n.times button{flex:1;border:1px solid #beb9af;border-radius:8px;font-size:15px}\n.times .chosen{background:var(--ink);color:white}\n.setup .btn{width:100%;margin-top:22px}\n.board{width:min(96vw,1380px);max-height:97dvh}\n.board .top{position:static}\n.desk{display:grid;grid-template-columns:1fr 1fr;background:#dfdcd3;gap:14px;padding:12px;height:calc(96dvh - 142px);min-height:260px}\n.frame{position:relative;min-height:0;min-width:0;display:grid;place-items:center}\n.frame img,.frame canvas{position:absolute;width:100%;height:100%;object-fit:contain}\ncanvas{cursor:crosshair;touch-action:none;background:white;box-shadow:0 2px 10px #0001}\n.desk.guides .frame:after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to right,transparent calc(100% - 1px),#a444315c 0),linear-gradient(to bottom,transparent calc(100% - 1px),#a444315c 0);background-size:33.333% 33.333%}\n.brushes{padding:10px 18px;display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}\n.brushes .btn{min-height:44px;padding:0 18px}\n.brushes input{accent-color:var(--ink);width:95px}\n.brushes time{font:bold 22px Consolas,monospace;color:var(--red)}\n.swatch{width:35px}\n.swatch:before{content:\"\";width:19px;height:19px;border-radius:50%;background:var(--c)}\n.swatch.on:before{outline:1px solid;outline-offset:4px}\n@media(max-width:1150px){\n.wrap{width:90%}\n.cover{height:39vw;min-height:385px}\n.actions{gap:16px}\n.card{aspect-ratio:1.66;padding:6%}\n.drawing{height:95%}\n.ctas .btn{padding:0 20px;gap:10px}\n}\n@media(max-width:960px){\n:host{--bar:70px}\n.brand{font-size:22px;gap:6px}\n.brand img{width:40px}\nnav{gap:18px;font-size:15px}\n.actions span{display:none}\n.actions .btn{padding:0 13px}\n.artist{width:64%;object-fit:cover;object-position:50% 50%;right:-6%}\n.intro{width:46%}\n.ctas{gap:10px}\n.ctas .btn{font-size:14px;padding:0 15px;min-height:46px}\n.intro p{font-size:14px;letter-spacing:0}\n.card{aspect-ratio:1.35}\n.card small{font-size:10px}\n.card strong{font-size:21px}\n.card em{font-size:13px}\n.drawing,.card:nth-child(2) .drawing{height:82%;top:auto;bottom:0}\n.clip{gap:4%}\n.clip small{letter-spacing:1px;font-size:10px}\n.reader{grid-template-columns:50% 50%}\n.brushes{gap:4px;padding:8px}\n.brushes input{width:60px}\n}\n@media(max-width:760px){\n:host{--bar:64px}\n.actions{gap:7px}\n.actions .btn{font-size:13px;min-height:38px;padding:0 12px}\n.actions svg{width:19px}\n.actions [data-act=favorites],.actions [data-act=menu]{width:34px}\n[data-act=menu]{display:flex}\nnav{display:none;position:absolute;inset:100% 0 auto;background:var(--paper);padding:16px;box-shadow:0 12px 14px #35241112;gap:5px}\nnav.open{display:flex;flex-direction:column}\n.cover{height:auto;display:flex;flex-direction:column;padding-top:34px}\n.intro{width:min(100%,410px);text-align:center}\n.eyebrow{justify-content:center;font-size:11px}\n.eyebrow:after{content:\"\";width:38px;height:2px;background:currentColor}\nh1{width:75%;margin:4% auto 2%}\n.ctas{justify-content:center;gap:14px;margin-top:18px}\n.ctas .btn{padding:0 20px}\n.artist{position:relative;right:auto;width:min(108%,560px);height:auto;margin-top:20px;mask-image:linear-gradient(transparent,#000 6%)}\n.heading{gap:10px;margin-bottom:16px}\n.heading small{font-size:10px;letter-spacing:1px}\n.end{font-size:13px;gap:4px}\nh2{font-size:24px}\n.grid{grid-template-columns:1fr}\n.card{aspect-ratio:auto;height:174px;padding:20px 24px}\n.card strong{font-size:25px;margin:9px 0 0}\n.round{margin-top:10px}\n.card .drawing,.card:nth-child(2) .drawing{height:100%;max-width:180px}\n.card:nth-child(2) .drawing{max-width:155px}\n.clip{gap:22px}\n.poster{height:142px;width:34%}\n.clip strong{font-size:19px}\n#works{grid-template-columns:repeat(2,1fr)}\nfooter .wrap{flex-wrap:wrap;padding:18px 0}\nfooter span{order:3;width:100%;font-size:12px}\n.reader{display:block;height:auto}\n.media{height:49dvh}\n.notes{padding:14px 22px}\n.notes h3{margin-top:14px}\n.top{padding:6px 10px}\n.top h2{font-size:19px}\n.desk{height:calc(96dvh - 184px);grid-template-columns:1fr;grid-template-rows:1fr 1fr;gap:6px;padding:6px}\n.brushes{gap:2px 6px}\n.brushes .tool{width:35px}\n.brushes .btn{font-size:13px;padding:0 12px}\n.brushes time{font-size:17px}\n.board .top h2{font-size:17px}\n}\n@media(max-width:450px){\n.heading small{display:none}\n.brand{font-size:19px}\n.brand img{width:33px}\n.actions{gap:3px}\n.actions .btn{padding:0 10px}\n}\n@media(max-width:360px){\n.actions .btn svg,.actions .btn i{display:none}\n.ctas .btn{padding:0 13px}\n.intro p{font-size:13px}\n.card .drawing{max-width:146px}\n.card:nth-child(2) .drawing{max-width:130px}\n}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation:none!important;transition:none!important}}\r\n\n.card:nth-child(2) .drawing{height:100%;width:auto;max-width:none;aspect-ratio:452/607;right:5%;background-size:277.44% auto;background-position:47% 100%;clip-path:polygon(10% 0,100% 0,100% 100%,0 100%,0 76%,8% 52%,8% 43%,15% 35%,6% 31%,6% 26%,16% 19%)}\n.frame{align-self:center;justify-self:center;width:100%;height:100%}\n.desk.trace{grid-template-columns:1fr;grid-template-rows:1fr}\n.trace .frame{grid-area:1/1}\n.trace canvas{background:transparent}\n.trace .frame:first-child{background:white}\n.trace img{opacity:.29}\n.trace .frame:first-child:after{display:none}\n.brushes [data-act=trace],.brushes [data-act=pause]{min-width:44px}\n@media(min-width:761px) and (max-width:960px){\n.artist{mask-image:linear-gradient(90deg,transparent,#000 12%);right:-8%}\n.intro{width:44%}\n.card:nth-child(2) .drawing{height:83%;right:0}\n}\n@media(min-width:961px) and (max-width:1090px){\n.artist{right:-6%;mask-image:linear-gradient(90deg,transparent,#000 10%)}\n}\n@media(max-width:760px){\n.card:nth-child(2) .drawing{right:9%}\n.board{width:100vw;max-height:100dvh;border-radius:0}\n.desk{height:calc(100dvh - 174px)}\n.brushes .btn svg{display:none}\n}\n@media(max-width:360px){\n.brushes{gap:0}\n.card:nth-child(2) .drawing{right:3%}\n}\n@media(max-height:540px) and (orientation:landscape){\n.desk{grid-template-columns:1fr 1fr;grid-template-rows:1fr;height:calc(100dvh - 120px);min-height:160px}\n.media{height:80dvh}\n}\r\n.print{display:flex;flex-direction:column;align-items:center;justify-content:center;height:calc(100% - 60px);gap:12px}\n.print img{height:calc(100% - 65px);max-width:96%;object-fit:contain}\n#saveFile{background:var(--orange);color:white;padding:0 20px;border-radius:30px}\r\n\n.view .analysis{display:none;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.view:is([data-layer=\"1\"],[data-layer=\"2\"]) .analysis{display:block}\n.view[data-layer=\"1\"] rect{opacity:.4}\n.analysis path{stroke-dasharray:1;animation:ink 1s ease-out backwards}\n.analysis path+path{animation-delay:.68s}\n@keyframes ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n.notes .credit{margin-top:10px;font-size:13px;color:var(--light)}\n.modes{display:flex;background:#eae7dd;border-radius:10px;padding:4px;margin:18px 0 10px}\n.modes button{flex:1;font-size:14px;border-radius:7px}\n.modes [aria-pressed=true]{background:var(--paper);box-shadow:0 1px 5px #0001;color:var(--red);font-weight:bold}\n.notes .hint{font-size:14px;color:#75402b}\n@media(prefers-reduced-motion:reduce){.analysis path{animation:none!important}}\r\n\n.work:is(:nth-child(1),:nth-child(2),:nth-child(5),:nth-child(7),:nth-child(8)) img{object-position:center top}\n.draft{border:1px solid var(--line);padding:7px 10px;margin-bottom:16px;border-radius:8px;background:#f1ede3;display:flex;align-items:center;justify-content:space-between;font-size:14px;gap:8px}\n.draft button{color:var(--red);flex-shrink:0;font-weight:bold}\n.draft small{display:block;letter-spacing:0;font-weight:400}\n.top .status{font-size:12px;color:var(--light);margin-left:auto}\n.board .top [data-act=close]{margin-left:0}\n@media(max-width:500px){.board .top h2{max-width:47vw;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.draft{font-size:13px}}\n@media(min-width:761px) and (max-width:860px){.brushes{gap:1px}.brushes .btn{padding:0 10px}}\r\n\n:host{--paper:#f7f3e9;--red:#ac3f23;--orange:#c64d23;--ink:#24211d;--line:#d7cfc0;display:block;background:var(--paper)}\n:host([data-docked=false]) main,[hidden]{display:none!important}\n:host([data-docked=false]){height:0}\n.wrap{width:min(90%,1360px)}\n.primary{background:#b74421}\n.primary:hover{background:#923818}\n.cover{height:clamp(460px,36vw,565px)}\n.intro{width:42%;z-index:2}\nh1{width:86%}\n.eyebrow{letter-spacing:2.4px}\n.portrait{position:absolute;right:-2%;height:100%;aspect-ratio:1.5;mix-blend-mode:multiply}\n.artist{width:100%;height:100%;right:0;object-fit:contain;mask-image:none}\n.inspect{position:absolute;bottom:6%;right:5%;z-index:2;padding:0 17px;background:var(--paper);border-radius:25px;box-shadow:0 3px 18px #4428111c;font-size:14px;font-weight:600;isolation:isolate}\n.points{position:absolute;inset:0}\n.points>[data-focus]{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);width:31px;min-height:31px;border:1px solid white;border-radius:50%;color:white;background:var(--red);box-shadow:0 0 0 6px #fff7;border-color:white;font:600 14px Georgia}\n.points>[aria-pressed=true]{background:#171613;box-shadow:0 0 0 9px #f6efe478}\n.annotation{position:absolute;left:6%;top:6%;width:37%;background:var(--paper);padding:16px 18px 9px;box-shadow:0 5px 28px #43270c24;border:1px solid #c9bcaa;border-radius:12px;animation:rise .3s}\n.annotation strong,.annotation small{display:block}\n.annotation strong{font-family:SimSun,serif;font-size:20px;margin:5px 0}\n.annotation p,.annotation button{font-size:14px}\n.annotation button,.lab-link{color:var(--red);font-weight:bold}\n.lab-link{font-size:15px;padding-left:6px}\n.ctas{gap:15px}\n.ctas .btn{padding:0 22px}\n.shelf,.switches,.related,.filters,.results button{display:flex;align-items:center}\n.shelf{justify-content:space-between;padding-top:26px}\n.switches{gap:32px}\n.switches button{position:relative;font:bold clamp(21px,1.8vw,27px) SimSun,serif;letter-spacing:1px;color:#746f66;padding:8px 0}\n.switches [aria-pressed=true]{color:var(--ink);-webkit-text-stroke:.55px}\n.switches [aria-pressed=true]:after{content:'';position:absolute;bottom:-2px;height:3px;left:4%;width:92%;background:var(--orange);border-radius:50%;transform:rotate(-2deg)}\n.all{font-size:14px}\n#courses,#gallery,#videos{padding:8px 0 40px;background:transparent}\n.heading{margin-bottom:9px}\n.heading small{margin:0;font-size:11px}\n.card,.clip,.work{border-radius:10px}\n.clip{background:#ebe5da}\n.related{gap:0 16px;flex-wrap:wrap;margin-top:12px}\n.related button{font-size:14px;color:var(--red);font-weight:600}\n.searchBox{width:min(660px,94vw)}\n.searchbar{padding:18px 22px 0}\n.searchbar input{letter-spacing:0;font:inherit;background:#fffcf6;border:1px solid #cdc5b6;width:100%;padding:12px;border-radius:9px}\n.filters{gap:18px;margin-top:10px;overflow-x:auto}\n.filters button{flex:none;font-size:14px}\n.filters [aria-pressed=true]{color:var(--red);font-weight:bold}\n.results{height:min(54dvh,550px);overflow:auto;padding:0 22px 20px}\n.results button{width:100%;text-align:left;justify-content:flex-start;padding:10px 0;gap:15px;border-top:1px solid var(--line)}\n.results img{height:60px;width:50px;object-fit:cover;border-radius:5px}\n.results span{flex:1}\n.results small{display:block;letter-spacing:.7px;margin-top:3px;color:#6c635b}\n.brushes{gap:5px}\n.brushes .btn{padding:0 13px;font-size:14px}\n@media(max-width:1200px){\n .cover{height:39vw;min-height:400px}\n .intro{width:44%}\n .portrait{right:-4%}\n .ctas{gap:10px}\n .ctas .btn{padding:0 17px;gap:9px}\n .lab-link{font-size:14px}\n}\n@media(min-width:761px) and (max-width:1030px){\n .portrait{width:64%;right:-7%}\n .artist{object-fit:cover;object-position:58% 50%;mask-image:linear-gradient(90deg,transparent,black 14%)}\n .inspect{right:10%}\n .ctas{flex-wrap:wrap}\n .ctas .btn{padding:0 15px}\n .lab-link{display:none}\n .intro p{font-size:14px;letter-spacing:0}\n .annotation{left:4%;width:43%}\n .brushes{gap:1px;padding:8px 2px}\n .brushes .btn{padding:0 7px}\n .brushes .btn svg{display:none}\n}\n@media(max-width:760px){\n .cover{height:auto;min-height:0}\n .intro{width:min(100%,410px)}\n .portrait{position:relative;right:auto;width:min(108%,560px);margin-top:15px;height:auto}\n .artist{position:absolute;inset:0;margin:0;mask-image:linear-gradient(transparent,#000 6%)}\n .inspect{font-size:12px;min-height:38px}\n h1{width:74%}\n .eyebrow{letter-spacing:1.6px}\n .lab-link{display:none}\n .switches{gap:18px}\n .switches button{font-size:19px;letter-spacing:0}\n .heading small{display:block}\n .annotation{left:5%;width:43%;padding:8px;top:2%}\n .annotation small{font-size:9px}\n .annotation strong{font-size:16px}\n .annotation p,.annotation button{font-size:12px}\n .annotation button{min-height:34px}\n .points>[data-focus]{width:24px;min-height:24px}\n .points>[data-focus=\"26\"]{left:13%;top:75%}\n .all{font-size:12px}\n .shelf{padding-top:14px}\n .brushes{gap:0 4px;padding:6px 4px}\n .brushes .btn{font-size:13px;padding:0 10px}\n .filters{gap:14px}\n}\n@media(max-width:415px){\n .all{display:none}\n .switches{width:100%;justify-content:space-between}\n .intro p{font-size:13px}\n .desk{height:calc(100dvh - 185px)}\n .brushes{gap:0}\n .brushes input{width:50px}\n .brushes .btn{padding:0 8px}\n .filters{gap:10px}\n .filters button{font-size:13px}\n}\n@media(max-width:355px){\n .heading small{letter-spacing:0}\n .ctas .btn{padding:0 12px}\n .annotation p{line-height:1.3}\n .desk{height:calc(100dvh - 202px)}\n}\r\n@media(max-width:355px){.eyebrow{letter-spacing:1px;font-size:10px;gap:8px;white-space:nowrap}.eyebrow:before,.eyebrow:after{width:24px}}\n@media(max-width:760px){.points>[data-focus=\"26\"]{left:29%;top:62%}}\r\n.frame video{position:absolute;inset:0;height:100%;width:100%;pointer-events:none;object-fit:contain}\n.trace video{opacity:.32}\r\n.playback{height:100%;display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#2a2824;color:#fffaf2}\n.pb-header,.pb-bar,.pb-bar label{display:flex;align-items:center;gap:18px}\n.pb-header,.pb-bar{padding:12px max(5vw,16px);background:#201f1c}\n.pb-header button{margin-left:auto}\n.pb-header span{color:#cec5b3;font-size:14px}\n.pb-space{min-height:0;min-width:0;margin:18px;display:grid;place-items:center}\n.pb-page{position:relative;background:white;box-shadow:0 8px 26px #0004}\n.pb-page canvas,.pb-page video,.pb-page img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:none;pointer-events:none}\n.pb-page video,.pb-page img{opacity:.28}\n.pb-bar button{width:64px;border:1px solid #ffffff77;border-radius:25px;font-size:15px;flex:none}\n.pb-bar button:hover{color:white;background:var(--red)}\n.pb-bar input{height:30px;min-width:0;accent-color:#f07440}\n#pb-scrub{flex:1}\n.pb-bar label{gap:10px;font-size:14px;white-space:nowrap}\n#pb-alpha{width:min(170px,24vw)}\n.brushes [data-act=review]{padding:0 9px;font-size:14px}\n@media(max-width:980px){.brushes .tool{width:35px}.brushes .btn{padding:0 9px}.brushes .btn svg{display:none}.brushes input{width:58px}}\n@media(max-width:760px){.desk{height:calc(100dvh - 178px)}.brushes .btn{font-size:13px}}\n@media(max-width:590px){.pb-bar{flex-wrap:wrap;gap:12px}.pb-bar label{width:100%;justify-content:center}#pb-alpha{width:60vw}.pb-header{font-size:15px}.pb-header span{font-size:12px}}\n@media(max-width:370px){.desk{height:calc(100dvh - 210px)}.brushes{padding:4px 2px}.brushes .tool{width:31px}.brushes [data-act=review]{padding:0 5px}}\n@media(max-height:540px) and (orientation:landscape){.desk{height:calc(100dvh - 162px)}.pb-header,.pb-bar{padding:4px 10px}.pb-space{margin:5px}}\r\n\n.switches .jump-scene{color:#ac4226}\n@media(max-width:760px){.shelf .all{display:none}.switches{width:100%;justify-content:space-between;gap:6px}.switches button{font-size:clamp(14px,4vw,20px);letter-spacing:0;white-space:nowrap}}\n@media(min-width:761px) and (max-width:900px){.switches{gap:17px}}\r\n.trio-shortcut{color:#a43f23;font-size:14px;font-weight:600;letter-spacing:.3px}@media(max-width:480px){.trio-shortcut{font-size:12px;letter-spacing:0}.heading{gap:4px}}\r\n</style><main>\n<section id=\"home\" data-enter><div class=\"wrap cover\">\n<div class=\"intro\">\n<div class=\"eyebrow\">FIGURE SKETCHING　 /　 21 课</div>\n<h1><span class=\"sr\">人物速写</span><span class=\"seal\" aria-hidden=\"true\">研习</span></h1>\n<p>从一根线条开始，捕捉人物的动态与神态。<br>看图解，跟着示范画，再用互动工具拆解动作。</p>\n<div class=\"ctas\"><button class=\"btn primary\" data-act=\"start\"><span id=\"start\">开始学习</span><i data-i=\"arrow\"></i></button><button class=\"btn outline\" data-act=\"setup\"><i data-i=\"clock\"></i>限时临摹</button><button class=\"lab-link\" data-jump=\"/practice\">互动训练 ↗</button></div>\n</div>\n<div class=\"portrait\"><img class=\"artist\" src=\"assets/hero.png\" alt=\"盘发的女孩正低头在膝上的速写本上作画\"><button class=\"inspect\" aria-pressed=\"false\" data-inspect>＋ 探索画面</button>\n<div class=\"points\" hidden>\n <button style=\"--x:55%;--y:31%\" aria-label=\"看眉眼\" data-focus=\"9\">1</button>\n <button style=\"--x:72%;--y:66%\" aria-label=\"看衣褶\" data-focus=\"25\">2</button>\n <button style=\"--x:28%;--y:54%\" aria-label=\"看握笔\" data-focus=\"26\">3</button>\n <div class=\"annotation\"><small>观察点 01 / 03</small><strong></strong><p></p><button>去学这课 →</button></div>\n</div>\r\n</div>\n</div></section>\n<div class=\"shelf wrap\"><div class=\"switches\" role=\"group\" aria-label=\"选择课程类型\"><button data-view=\"courses\" aria-pressed=\"true\">随堂图解</button><button data-view=\"videos\" aria-pressed=\"false\">视频跟画</button><button data-view=\"gallery\" aria-pressed=\"false\">结构赏析</button><button data-jump=\"/practice/scene\" class=\"jump-scene\">场景速写 ↗</button></div><button class=\"all\" data-jump=\"/learn\">学习中心　↗</button></div><section id=\"courses\"><div class=\"wrap\">\n<div class=\"heading\"><button class=\"trio-shortcut\" data-jump=\"/practice/trio\">3D　/　三人场景实验室 ↗</button><button class=\"end\" data-act=\"progress\" id=\"progress\"></button></div>\n<div class=\"grid\" id=\"chapters\"></div>\n</div></section>\n<section id=\"videos\" hidden><div class=\"wrap\">\n<div class=\"heading\"><small>VIDEO　 /　 3 段示范</small><button class=\"end\" data-jump=\"/practice/cinema\">进入影院 ↗</button></div>\n<div class=\"grid\" id=\"clips\"></div></div></section>\n<section id=\"gallery\" hidden><div class=\"wrap\">\n<div class=\"heading\"><small>MASTERS　 /　 8 幅原作</small><button class=\"end\" data-act=\"random\"><i data-i=\"shuffle\"></i>随机赏析</button></div>\n<div id=\"works\"></div></div></section>\n</main><dialog id=\"panel\" aria-labelledby=\"title\"></dialog><dialog id=\"zoom\" aria-label=\"放大查看\"></dialog><output id=\"toast\" role=\"status\"></output>";
const assets={"0":"assets/masters/0191bb9a05efb7acce27b4e48587aee4.jpg","1":"assets/masters/25bbd3c99b901bde2ae21cb19aa655cf.jpg","2":"assets/masters/3da9976796b4d785ee0033457e9d7f27.jpg","3":"assets/masters/4afaab07020bef34181059500d4706d9.jpg","4":"assets/masters/6e1f702626fd041703416fc0fe50c12f.jpg","5":"assets/masters/ad66b46197a919378154db11fbcc1043.jpg","6":"assets/masters/b7f7130e020efb9e51c2ae19bf77b3e6.jpg","7":"assets/masters/f4d4b044748c2ab8473553385cdcc3e1.jpg","8":"assets/features/4cb894878ed74dc2b4fd574a8f69b02e.jpg","9":"assets/features/55e8f74ebf96e1686a85841f23fc8777.jpg","10":"assets/features/6ec4b06fafb4ee30318252c0bde85a51.jpg","11":"assets/features/c0a46d74adbe0f93b563a6728a36055a.jpg","12":"assets/features/db893bc9892a64a5771694fc54ec2ff0.jpg","13":"assets/motion/43f8ccdcab09279272a067792e402272.jpg","14":"assets/motion/4afd4edecb14ad6817177a10aa001afb.jpg","15":"assets/motion/739f653bbbb2d14ad94ab455b762932e.jpg","16":"assets/motion/a14555fafdf9440bb93d24aaa0545cc2.jpg","17":"assets/motion/a60a32127d70889a7ba508d292217ae1.jpg","18":"assets/motion/c8321e37b53ebdfed79ce5b07f9ef698.jpg","19":"assets/motion/cff20007ef410c25313533f77ce47317.jpg","20":"assets/motion/e732d3caa2a354e0b67d2e91c68ea835.jpg","21":"assets/line/1c1958bee57ac90745a1d0310883759a.jpg","22":"assets/line/3ead181a5510d26af0fdea28e3bb1f44.jpg","23":"assets/line/9e9c871404161f86efe7d1f16b797703.jpg","24":"assets/line/a13e97ed65d5d471617cd168598e9493.jpg","25":"assets/line/a79147084d793d22951a41f0f0426ccb.jpg","26":"assets/line/a99fc1203ff17d475ccec44f80b3a9b2.jpg","27":"assets/line/eb6360d76b36ecceb5c128dc8003ac03.jpg","28":"assets/line/f21eda6094cf0e6f09aba9cf7b22d20d.jpg","v0":"assets/video/32e2bb2fdf97aa2dd2e1c7c47cda4fbe_raw.mp4","v1":"assets/video/3368f491f02703acfb6e36fd7fcdf3cd_h264.mp4","v2":"assets/video/6fc4ed855363782a048fd068c5387539_h264.mp4"},pictures={"0":"assets/masters/0191bb9a05efb7acce27b4e48587aee4.jpg","1":"assets/masters/25bbd3c99b901bde2ae21cb19aa655cf.jpg","2":"assets/masters/3da9976796b4d785ee0033457e9d7f27.jpg","3":"assets/masters/4afaab07020bef34181059500d4706d9.jpg","4":"assets/masters/6e1f702626fd041703416fc0fe50c12f.jpg","5":"assets/masters/ad66b46197a919378154db11fbcc1043.jpg","6":"assets/masters/b7f7130e020efb9e51c2ae19bf77b3e6.jpg","7":"assets/masters/f4d4b044748c2ab8473553385cdcc3e1.jpg","8":"assets/features/4cb894878ed74dc2b4fd574a8f69b02e.jpg","9":"assets/features/55e8f74ebf96e1686a85841f23fc8777.jpg","10":"assets/features/6ec4b06fafb4ee30318252c0bde85a51.jpg","11":"assets/features/c0a46d74adbe0f93b563a6728a36055a.jpg","12":"assets/features/db893bc9892a64a5771694fc54ec2ff0.jpg","13":"assets/motion/43f8ccdcab09279272a067792e402272.jpg","14":"assets/motion/4afd4edecb14ad6817177a10aa001afb.jpg","15":"assets/motion/739f653bbbb2d14ad94ab455b762932e.jpg","16":"assets/motion/a14555fafdf9440bb93d24aaa0545cc2.jpg","17":"assets/motion/a60a32127d70889a7ba508d292217ae1.jpg","18":"assets/motion/c8321e37b53ebdfed79ce5b07f9ef698.jpg","19":"assets/motion/cff20007ef410c25313533f77ce47317.jpg","20":"assets/motion/e732d3caa2a354e0b67d2e91c68ea835.jpg","21":"assets/line/1c1958bee57ac90745a1d0310883759a.jpg","22":"assets/line/3ead181a5510d26af0fdea28e3bb1f44.jpg","23":"assets/line/9e9c871404161f86efe7d1f16b797703.jpg","24":"assets/line/a13e97ed65d5d471617cd168598e9493.jpg","25":"assets/line/a79147084d793d22951a41f0f0426ccb.jpg","26":"assets/line/a99fc1203ff17d475ccec44f80b3a9b2.jpg","27":"assets/line/eb6360d76b36ecceb5c128dc8003ac03.jpg","28":"assets/line/f21eda6094cf0e6f09aba9cf7b22d20d.jpg","v0":"assets/video/32e2bb2fdf97aa2dd2e1c7c47cda4fbe_raw_poster.jpg","v1":"assets/video/3368f491f02703acfb6e36fd7fcdf3cd_h264_poster.jpg","v2":"assets/video/6fc4ed855363782a048fd068c5387539_h264_poster.jpg"};
let lab;
// 图版编号与 assets 中的文件名对应。每课包含观察方法、动手任务和自查问题。
const chapters = [
  ['线条基础',[
    [26,'认识笔锋','把笔竖起，用笔尖画细线。然后放低笔杆，让笔芯侧面接触纸面，观察线条宽度如何变化。','交替画五组细线和宽线，每组只改变笔杆角度。','不加大力气，能不能让线条变宽？'],
    [23,'起笔与收笔','留意图中箭头两侧的线组。下笔时从轻到重，再提起笔尖，就能把一笔的两端收细。','画一排弧线，让最重的位置依次移到开头、中间和末尾。','三组线条的重心有没有区别？'],
    [22,'正锋画发束','先眯眼观察头发最深的几块。顺着发根到发梢的方向分组，发梢用提笔的细线收住。','选三束方向不同的头发，每束保留一道纸白。','缩小画面后，还能分清发束的朝向吗？'],
    [28,'侧锋铺体积','观察方体、圆柱和球体交界处的转折。用笔芯侧面排出一组灰调子，方体在棱边停笔，球体逐渐减轻力度。','画一个方块和一个球，光都从左上方来。','方块的转折是否比球面更明确？'],
    [24,'短袖的转折','袖口围着手臂转动。先画手臂的中轴，再用弧线概括袖口，腋下受挤压的地方加重。','把袖子看成短圆筒，先画穿透的椭圆，再擦去被遮住的边。','袖口两端是否绕到了手臂后方？'],
    [25,'肘部的衣褶','手臂弯曲时，内侧布料受到挤压，外侧被拉长。比较两侧线条的长短和疏密。','用一根长线带过肘外侧，再用三根短线交代内侧挤压。','去掉碎褶后，肘部的弯曲方向还清楚吗？'],
    [21,'裤脚的虚实','从大腿外侧向下看，长轮廓在膝盖处换方向。接近裤脚时，布料堆积，短线和暗部更集中。','只选膝盖和裤脚两组褶皱，其余地方留白。','最重的几笔是否落在布料重叠处？'],
    [27,'整合线与面','沿着图里的提示线观察腿部轮廓。用正锋确定转折，用侧锋压住重叠处，最后补几根轻线。','临摹一只弯曲的裤腿，限制自己只用三档深浅。','轮廓、暗部和辅助线能否一眼分开？']
  ]],
  ['人物动态',[
    [14,'一笔抓住动势','从头部沿脊柱走向支撑脚，找出贯穿动作的长线。先看它接近直线、C 形还是 S 形。','任选三个人物，每人只用一条主线和两条四肢线。','遮住照片，仅看线条能否辨认动作？'],
    [15,'肩线与胯线','找到左右肩峰和骨盆两端，各连成一条短轴。比较两条轴的倾斜角度，再连接胸腔和骨盆。','把同一动作画两遍，第二遍略微夸大肩胯倾斜。','哪一遍更能看出身体的扭转？'],
    [17,'寻找重心','先判断哪只脚在承重，再观察躯干相对支撑脚的偏移。抬起的腿和伸开的手臂也会影响平衡。','选一个单脚支撑动作，画出地面线和支撑点，再补躯干。','人物看起来能站稳，还是正在向前移动？'],
    [20,'四肢的节奏','从肩到手腕、从髋到脚尖分别连线。先看一整条肢体的弧度，再补上关节转折。','用四条长线概括四肢，再用小点标出肘膝。','手脚是否把动作延伸到了末端？'],
    [13,'剪影与负形','留意手臂和腰侧之间、双腿之间的空隙。这些空白的大小和角度能帮你校准动作。','挑一个姿态，先画两块空隙，再围绕它们补出人物。','空隙的宽窄与原图一致吗？'],
    [16,'坐姿的透视','坐下时大腿朝着视线伸出，纸面上的长度会缩短。用膝盖与骨盆的高低差确定大腿方向。','标出头顶、坐骨、两膝和双脚，再用体块连接。','两条腿的前后距离能看出来吗？'],
    [18,'蹲姿的遮挡','沿着离你最近的膝盖找轮廓。碰到后方躯干时，让后面的线停下，保留前方形体的连续性。','依次画近侧膝盖、前臂和胸腔，最后补远侧腿。','前后的轮廓有没有错误地连在一起？'],
    [19,'从动态到结构','对照同一姿态的多个阶段。动作线决定方向，胸腔和骨盆决定体积，衣服最后依附在体块上。','连续画三遍，分别只画动态、加上体块、补上外轮廓。','第三遍还保留着第一遍的力度吗？']
  ]],
  ['五官刻画',[
    [12,'眼眶与眼球','把眼球想成被上下眼睑包裹的球体。先定位内外眼角，再找上眼睑弧线的最高点。','画三组不同视角的眼睛，先画完整眼球，再加眼睑。','虹膜是否被上眼睑自然遮住了一部分？'],
    [9,'眼神与眉形','对照照片和线稿，观察眉头、眉峰和瞳孔的相对位置。上眼睑投下的阴影往往比下眼睑重。','选一双眼睛，固定眼角位置，只改变瞳孔朝向画三遍。','左右眼的视线是否落在同一方向？'],
    [10,'鼻子的底面','先找鼻梁的中线，再用短折线连接鼻翼和鼻尖。仰视时鼻底露得更多，俯视时会被鼻尖遮住。','从图中各选一个平视和仰视的鼻子，只铺鼻底暗面。','不用完整外轮廓，能否看出鼻尖朝向？'],
    [11,'嘴唇与口缝','先观察两侧嘴角的高低，用有起伏的线画出口缝。下唇受光处可以留白，唇下阴影提示厚度。','临摹一张微张的嘴，只用口缝、嘴角和唇底三处暗色。','嘴角的轻重是否保留了原来的表情？'],
    [8,'耳廓的穿插','先用大弧线概括耳轮，再找里面分叉的对耳轮。耳甲腔压暗，耳垂用短而轻的弧线带过。','选正侧面和偏后方各一只耳朵，比较外轮廓的宽度。','内部结构是否随外轮廓一起转向？']
  ]]
];
const films=[
 ['肩胯与站姿','03:51',1,[[18,'找两横一竖','对照肩线和胯线，把两条短轴的方向记在纸上。'],[104,'搭出躯干','暂停画面，找到胸腔底部和骨盆上缘之间的距离。'],[196,'连接下肢','比较两膝的高度，再看小腿如何接到脚踝。']]],
 ['躯干起形','02:39',2,[[12,'定位外形','观察人物在画面里的最高点与最低点。'],[72,'概括胸腔','跟着蓝线画出胸腔的倾斜和腰部的收束。'],[135,'检查转折','沿着骨盆到膝盖的轮廓检查腿部方向。']]],
 ['头身比例','02:00',0,[[9,'观察站姿','先估计头顶到下巴的长度，把它当作测量单位。'],[54,'分段比较','用一个头高沿着画面向下比较，记下骨盆的位置。'],[102,'复核比例','比较膝盖和脚踝的落点，注意屈腿带来的高度变化。']]]
];
const works=[
 ['椅上的人物','看椅背、靠垫和小腿形成的三组斜线。用最浅的线先画椅子，再把人物的重量交给椅面。'],
 ['昂首站姿','从帽沿到下巴留出一块亮面，再沿背部向下寻找长弧。试着用一根线连起颈部和脚跟。'],
 ['低头的孩子','帽檐遮住脸部，目光自然转到双手。沿手臂和裤腿找出两条指向手部的斜线。'],
 ['跪姿与光影','从头巾到围裙的亮部把身体分成几个大面。先用纸白留出最亮的地方，再补膝下的投影。'],
 ['行走的瞬间','观察两只脚与地面的接触方式。遮住人物上半身，看看哪条腿正把身体向前推。'],
 ['衣裙与步态','比较左右两组人物的裙摆方向。左边的长线向下垂落，右边的斜线把视线带向迈出的脚。'],
 ['持伞的女子','伞和椅背提供了两条近乎竖直的参照线。与它们对比，找出人物肩部和腰部的偏移。'],
 ['俯身的女子','从背部的大弧线起笔，找出围裙与裙摆重叠的暗部。只用两档深浅试画一次。']
];

// 每张图以预览图的实际宽高为坐标系，朱线标出主要动势，蓝线标出结构参照。
const studies=[
 [300,469,'斜坐在椅子上的男子','沿朱线看躯干怎样向后靠。蓝线标出椅背、椅面和双腿的倾角。','M211 62 Q238 145 168 220 L72 205 76 374 M218 103 L189 160 127 208','M230 142 L233 369 M67 231 L232 259 264 244 M160 238 L70 246 35 307 M127 145 L208 82'],
 [300,449,'年老的农夫 · 弗罗斯特 · 1887','朱线先向前鼓起，再沿承重腿落地。用蓝色水平线比较肩、腰和膝的位置。','M183 53 Q176 87 146 124 Q108 170 142 210 L174 305 183 384','M146 105 L200 86 M109 175 L171 158 M126 313 L191 311 M148 192 L134 297 140 375 M89 391 L199 391'],
 [300,273,'','朱线把低下的头和坐着的身体连起来。蓝线沿两条手臂汇向膝前。','M222 49 Q155 36 124 91 T106 167 Q117 194 166 208','M152 81 L136 141 202 172 M211 90 L235 146 251 177 M84 134 L160 179 M32 243 L105 212 179 210'],
 [300,269,'','朱线在腰部转向，再折回到膝盖。蓝线让你看清前臂与小腿的方向。','M74 46 Q104 67 140 116 Q159 152 132 177 L100 221 224 235','M93 85 L75 137 39 95 M116 140 L174 115 M167 153 L184 196 269 213 M83 243 L242 243'],
 [273,480,'农民青年拿着一个大啤酒杯 · 莫勒纳尔','朱线从歪向一边的头部回到支撑脚。蓝线比较两只脚的高度和手臂的折角。','M109 50 Q142 81 156 172 Q169 211 131 291 L150 403','M119 108 L180 65 125 21 M122 115 L99 177 57 155 M123 169 L197 179 M179 203 L170 287 221 380 M96 421 L238 384'],
 [300,327,'','用朱线对比直立与侧倾的两组姿态。蓝线标记腰部和衣裙下摆的方向。','M45 59 Q74 98 52 134 L41 301 M265 56 Q228 84 220 128 L223 304','M31 128 L81 142 M8 291 L95 302 M235 69 L274 90 M190 115 L252 152 M178 280 L267 288 M232 79 L198 99 175 136'],
 [300,457,'威廉·亨利·卡文迪夫人像 · 安格尔 · 1815','朱线从头部经过腰腹落到脚尖。蓝线沿椅背和手臂展开，比较垂直线与斜线。','M149 64 Q121 131 143 195 Q161 265 148 393','M110 128 L182 118 M120 133 L109 190 73 208 M185 133 L189 182 173 251 M199 151 L192 373 M277 161 L259 379 M121 138 L163 146'],
 [300,445,'正在穿溜冰鞋的女子 · 法伊弗','朱线从帽檐下方绕过弓起的背部。蓝线连接手肘、手腕和脚踝，指向系鞋的动作。','M102 90 Q146 92 199 143 Q273 210 210 248 L121 225 93 351','M172 141 L153 214 111 296 M112 139 L105 203 94 250 M136 216 L229 250 M154 294 L186 350 242 361 M41 375 L134 362']
];

'use strict';
const $=s=>root.querySelector(s);
const icons={
 arrow:'M3 12h18m-7-7 7 7-7 7',prev:'M21 12H3m7-7-7 7 7 7',next:'m9 6 6 6-6 6',
 clock:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 4V2m6 6 2-2m-8 8 3-4',
 bookmark:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z',
 play:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 8.5l5 3.5-5 3.5z',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 shuffle:'M3 6h2c7 0 7 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 4-3M15 8q2-2 4-2h2m-3-3 3 3-3 3',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6m-3-3v6',
 check:'m4 12 5 5L20 6',pen:'m3 21 5-1L21 7l-4-4L4 16zM14 6l4 4',undo:'M3 10h12a5 5 0 1 1 0 10H9M8 5l-5 5 5 5',
 eraser:'m9 20-6-6L14 3l7 7-10 10H9zm-2-10 8 8m-4 2h10',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 grid:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
root.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
const pic=id=>pictures[id], pad=n=>String(n).padStart(2,'0');
const lessons=chapters.flatMap(([name,ls],chapter)=>ls.map(([id,title,look,task,test],n)=>({name,id,title,look,task,test,chapter,n})));
const records={};
lessons.forEach(l=>records[l.id]=l);
works.forEach(([title,look],id)=>records[id]={title,look,id,name:'大师作品'});
films.forEach(([title,time,id,steps])=>records['v'+id]={title,time,id:'v'+id,steps,name:'视频课堂'});
let state={done:[],saved:[],last:null},memoryOnly=false;
try{Object.assign(state,JSON.parse(localStorage.getItem('line.pro.progress.1')))}catch{memoryOnly=true}
const panel=$('#panel'), zoom=$('#zoom');
let storeSketch,timer,notice,release,back=null,current,dirty=false,confirmExit=false;
function toast(t){clearTimeout(notice);let out=$('#toast');(panel.open?panel:root).append(out);out.textContent=t;out.classList.add('show');notice=setTimeout(()=>out.classList.remove('show'),2200)}
function persist(){
 try{localStorage.setItem('line.pro.progress.1',JSON.stringify(state))}catch{memoryOnly=true}
 if(memoryOnly)toast('存储不可用，记录仅本次有效');window.dispatchEvent(new Event('pro-progress'));
 home();
}
function resume(){
 const i=lessons.findIndex(l=>l.id===state.last);
 if(i<0)return lessons[0].id;
 return (!state.done.includes(state.last)?state.last:lessons.slice(i+1).concat(lessons).find(l=>!state.done.includes(l.id))?.id)??lessons[0].id;
}
function home(){
 $('#start').textContent=state.done.length===21?'重新温习':state.last==null?'开始学习':'继续学习';
 $('#progress').innerHTML=icon('book')+'学习进度 '+state.done.length+' / 21'+icon('next');
 $('#chapters').innerHTML=chapters.map(([name,ls],i)=>{
 let n=ls.filter(([id])=>state.done.includes(id)).length;
 return `<button class="card" data-act="chapter" data-id="${i}"><small>CHAPTER 0${i+1}</small><strong>${name}</strong><em>${n?'已完成 '+n+' / ': '共 '}${ls.length} 课</em><span class="round">${icon('arrow')}</span><span class="drawing"></span></button>`
 }).join('');
}
home();
$('#clips').innerHTML=films.map(([title,time,id],i)=>`<button class="clip" data-act="open" data-id="v${id}"><span class="poster"><img src="${pic('v'+id)}" loading="lazy" alt=""><i>${icon('play')}</i></span><span><small>DEMO 0${i+1}</small><strong>${title}</strong><em>▶　${time}</em></span></button>`).join('');
$('#works').innerHTML=works.map(([title],i)=>`<button class="work" data-act="open" data-id="${i}"><img src="${pic(i)}" alt="${title}" loading="lazy"><i>${icon('zoom')}</i></button>`).join('');
const action=(a,label,klass='',id='')=>`<button data-act="${a}" data-id="${id}" class="${klass}">${label}</button>`;
const tool=(a,k,label)=>`<button data-act="${a}" class="tool" title="${label}" aria-label="${label}">${icon(k)}</button>`;
function cleanup(){
 clearInterval(timer);release?.();release=null;
 if($('#toast'))root.append($('#toast'));
 $('#toast').classList.remove('show');
 panel.querySelector('video')?.pause();
}
function show(title,content,cls='',parent=null){
 cleanup();back=parent;panel.className=cls;panel.innerHTML=`<div class="top">${parent?tool('back','prev','返回'):''}<h2 id="title">${title}</h2>${tool('close','close','关闭')}</div>${content}`;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;panel.querySelector('[data-act=close]').focus({preventScroll:true});
}
function closePanel(){
 if(dirty&&!storeSketch?.()){if(!confirmExit){confirmExit=true;toast('画稿尚未导出，再次关闭将丢弃画稿');setTimeout(()=>confirmExit=false,3500);return}}
 dirty=false;confirmExit=false;cleanup();panel.close();panel.innerHTML='';
}
panel.oncancel=e=>{e.preventDefault();closePanel()};
panel.onclick=e=>{if(e.target===panel){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanel()}};
function index(ch=null){
 const group=lessons.filter(l=>ch===null||l.chapter===ch);
 show(ch===null?'学习进度 · '+state.done.length+' / 21':chapters[ch][0],`<div class="list">${group.map(l=>action('read',`<small>${pad(l.chapter+1)}.${pad(l.n+1)}</small>${l.title}${state.done.includes(l.id)?'<b>已完成</b>':state.last===l.id?'<b>上次学习</b>':''}${icon('next')}`,'',l.id)).join('')}</div>`);
 backIndex=()=>index(ch);
}
let backIndex;
function favorites(){
 show('我的收藏 · '+state.saved.length,`<div class="list">${state.saved.length?state.saved.map(id=>action('saved',`<img src="${pic(id)}" alt=""><span>${records[id].name} · ${records[id].title}</span>${icon('next')}`,'',id)).join(''):'<p>还没有收藏。打开课程、示范或作品，点击「收藏」就能在这里找到它。</p>'+action('start','从课程开始 '+icon('arrow'),'btn dark')}</div>`);
}
function saveLabel(){return icon('bookmark')+(state.saved.includes(current)?'已收藏':'收藏')}
function openRecord(id,parent=null){
 const l=records[id];current=l.id;
 const {name,title,look,steps,chapter,n,task,test}=l,isLesson=chapter!=null;
 if(isLesson){state.last=current;persist()}
 const items=isLesson?lessons:steps?films.map(f=>records['v'+f[2]]):works.map((_,i)=>records[i]);
 const position=items.indexOf(l);
 let media=steps?`<video controls playsinline preload="metadata" poster="${pic(id)}" src="${assets[id]}"></video>`:`<button class="view" data-act="zoom" aria-label="放大图版"><img src="${pic(id)}" alt="${title}">${isLesson?'':studyOverlay(current)}<i>${icon('zoom')}</i></button>`;
 let notes=steps?'<h3>分段跟画</h3>'+steps.map(([sec,label,text])=>action('seek',`<span>${pad(Math.floor(sec/60))}:${pad(sec%60)}</span><div><strong>${label}</strong><p>${text}</p></div>`,'step',sec)).join(''):`<h3>${isLesson?'观察要点':'读画笔记'}</h3><p>${look}</p>${isLesson?`<h3>动手画</h3><p>${task}</p><h3>画完想一想</h3><p>${test}</p>`:''}`;
 show(title,`<div class="reader"><div class="media">${media}</div><div class="notes"><div class="row"><small>${name}　${pad(position+1)} / ${items.length}</small>${action('save',saveLabel(),state.saved.includes(current)?'saved':'')}</div>${!isLesson&&!steps?analysisControls(current):''}${notes}
 ${linksFor(l)}<div class="row tools">${steps?action('freeze','定格临摹','btn dark'):''}${action('practice',icon('pen')+'临摹练习','btn outline',steps?[17,19,15][+id[1]]:id)}${isLesson?action('complete',state.done.includes(current)?'已完成 ✓':'完成本课','btn primary'):''}</div>
 <div class="row pager">${position?action('sibling',icon('prev')+'上一个','',items[position-1].id):'<span></span>'}${isLesson?action('chapter','本章目录','',chapter):''}${position<items.length-1?action('sibling','下一个'+icon('arrow'),' ',items[position+1].id):action('close','结束浏览')}</div>
 </div></div>`,'wide',parent);
}
function enlarge(){
 zoom.innerHTML=`<div class="zoomtools">${action('less','缩小')}${action('fit','适应')}${action('more','放大')}${tool('unzoom','close','关闭大图')}</div><div class="scroll"><img src="${pic(current)}" alt="${records[current].title}"></div>`;
 zoom.showModal();let box=$('.scroll'),img=box.firstElementChild,scale=1;
 const resize=amount=>{
 let x=(box.scrollLeft+box.clientWidth/2)/box.scrollWidth,y=(box.scrollTop+box.clientHeight/2)/box.scrollHeight;
 scale=amount?Math.min(6,Math.max(1,scale*amount)):1;
 img.style.width=Math.min(box.clientWidth,box.clientHeight*img.naturalWidth/img.naturalHeight)*scale+'px';
 box.scrollLeft=x*box.scrollWidth-box.clientWidth/2;box.scrollTop=y*box.scrollHeight-box.clientHeight/2;
 };
 img.onload=()=>resize(0);if(img.complete)resize(0);
 zoom.onclick=e=>{let a=e.target.closest('button')?.dataset.act;if(a==='unzoom')zoom.close();else if(a)resize({more:1.5,less:1/1.5,fit:0}[a]);else if(e.target===img&&!moved)resize(scale>1?0:2.5)};
 box.onwheel=e=>{if(e.ctrlKey){e.preventDefault();resize(e.deltaY<0?1.1:1/1.1)}};
 let moved=false;img.onpointerdown=e=>{moved=false;if(e.pointerType!=='mouse')return;e.preventDefault();img.setPointerCapture(e.pointerId);img.onpointermove=v=>{if(!v.buttons)return;moved=true;box.scrollBy(-v.movementX,-v.movementY)}};
}
root.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]'),a=el?.dataset.act,id=el?.dataset.id;
 switch(a){
 case 'close':closePanel();break;
 case 'back':back?.();break;
 case 'chapter':index(+id);break;
 case 'progress':index();break;
 case 'start':openRecord(resume());break;
 case 'open':openRecord(id);break;
 case 'read':openRecord(id,backIndex);break;
 case 'saved':openRecord(id,favorites);break;
 case 'sibling':openRecord(id,back);break;
 case 'favorites':favorites();break;
 case 'zoom':enlarge();break;
 case 'random':openRecord(Math.floor(Math.random()*8));break;
 case 'save':case 'complete':{
 let favorite=a==='save',list=favorite?state.saved:state.done,i=list.indexOf(current);
 if(i<0)list.unshift(current);else list.splice(i,1);persist();if(!favorite&&i<0)lab.log('完成图解 · '+records[current].title,current);
 el.innerHTML=favorite?saveLabel():i<0?'已完成 ✓':'完成本课';
 if(favorite)el.classList.toggle('saved',i<0);
 toast(favorite?(i<0?'已加入我的收藏':'已取消收藏'):(i<0?'已完成 '+state.done.length+' / 21 课':'已取消完成标记'));break}
 case 'seek':{let v=$('video');v.currentTime=+id;v.play().catch(()=>{if(v.isConnected)toast('请点击视频播放')});break}
 case 'setup':setup();break;
 case 'freeze':{let v=$('video');v.pause();window.Paper.video(sourceId(current),v.currentTime);break}
 case 'practice':{let old=current,ret=back;setup(id,()=>openRecord(old,ret));break}
 }
});
// 临摹工作台。保留矢量笔迹，撤销或重绘时不损失清晰度。
const draftKey='line.pro.draft.v1';
function getSketch(){
 try{const draft=JSON.parse(localStorage.getItem(draftKey));if(draft?.id==='snap'&&!restoreSnapshot(draft.snapshot))return null;if(draft&&records[draft.id]&&draft.strokes.length)return draft}catch{}
 return null;
}
function setup(id,parent=null){
 const draft=getSketch();
 let choice=id==null?Math.floor(Math.random()*8):+id,seconds=180;
 const choices=Object.values(records).filter(x=>!x.steps&&x.id!=='snap');
 show('临摹练习',`<div class="setup"><div class="row"><img id="sample" alt="参考图预览"><label><span>选择参考图</span><select>${['大师作品',...chapters.map(c=>c[0])].map(group=>`<optgroup label="${group}">${choices.filter(x=>x.name===group).map(x=>`<option value="${x.id}">${x.title}</option>`).join('')}</optgroup>`).join('')}</select>${action('another',icon('shuffle')+'随机换图')}</label></div><h3>练习时长</h3><div class="times">${[30,60,180,300,600,0].map(t=>action('duration',t===30?'30秒':t?t/60+'分':'自由',t===seconds?'chosen':'',t)).join('')}</div><p>可以在纸上跟画，也可以直接在画板上临摹。计时结束后仍能继续画，离开前记得导出画稿。</p>${action('go','开始练习 '+icon('arrow'),'btn primary')}</div>`,'',parent);
 function select(n){choice=n;$('select').value=n;$('#sample').src=pic(n)}
 if(draft){
  const banner=document.createElement('div');banner.className='draft';
  banner.innerHTML=`<span>草稿 · ${records[draft.id].title}<small>新画稿会覆盖上一份草稿</small></span>${action('restore','继续画 '+icon('arrow'))}`;
  $('.setup').prepend(banner);banner.lastElementChild.onclick=()=>board(draft.id,0,draft.strokes);
 }
 select(choice);$('select').onchange=e=>select(+e.target.value);
 $('[data-act=another]').onclick=()=>select((choice+1+Math.floor(Math.random()*28))%29);
 $('.times').onclick=e=>{const b=e.target.closest('button');if(b){$('.chosen').classList.remove('chosen');b.classList.add('chosen');seconds=+b.dataset.id}};
 $('[data-act=go]').onclick=()=>board(choice,seconds);
}
function board(id,seconds,restored=[]){
 dirty=false;confirmExit=false;
 const snap=records[id].snapshot,film=snap?.kind==='film';
 show(records[id].title,`<div class="desk"><div class="frame">${film?`<video id="reference" playsinline muted preload="auto" aria-label="定格参考" src="${assets[snap.id]}"></video>`:`<img id="reference" alt="临摹参考图" src="${pic(id)}">`}</div><div class="frame"><canvas aria-label="临摹画板"></canvas></div></div>
 <div class="brushes"><time></time>${action('pause','暂停')}${tool('guides','grid','辅助格')}${action('trace','描图')}${['#272522','#d54320'].map((color,i)=>`<button class="swatch ${i?'':'on'}" style="--c:${color}" data-color="${color}" aria-label="${i?'朱红笔':'炭笔'}"></button>`).join('')}<input type="range" min="1" max="26" value="4" aria-label="画笔粗细">${tool('erase','eraser','橡皮擦')}${tool('undo','undo','撤销')} ${action('review','回放')}${action('export',icon('download')+'导出','btn outline')}${action('archive','存入作品墙','btn dark')}</div>`,'board');
 const born=Date.now();const canvas=$('canvas'),ctx=canvas.getContext('2d'),reference=$('#reference'),desk=$('.desk'),frames=desk.children;
 const strokes=restored;
 let saveDelay,hasDraft=restored.length>0;
 const status=document.createElement('span');status.className='status';status.textContent=hasDraft?'草稿已恢复':'自动存草稿';
 $('.top').insertBefore(status,$('.top [data-act=close]'));
 storeSketch=()=>{
 clearTimeout(saveDelay);
 try{
 if(strokes.length){
 const json=JSON.stringify({id,strokes,snapshot:snap},(key,val)=>typeof val==='number'?Math.round(val*100)/100:val);
 localStorage.setItem(draftKey,json);hasDraft=true;status.textContent='草稿已保存';
 }else if(hasDraft){localStorage.removeItem(draftKey);hasDraft=false;status.textContent='画板为空'}
 dirty=false;window.dispatchEvent(new Event('pro-progress'));return true;
 }catch{status.textContent='未保存，请导出';return false}
 };
 function autosave(){const save=$('[data-act=archive]');save.disabled=false;save.textContent='存入作品墙';clearTimeout(saveDelay);status.textContent='正在保存';saveDelay=setTimeout(storeSketch,550)}
 let color='#272522',active=null,pointer=-1,loaded=false,trace=false;
 const listen=(a,fn)=>$('[data-act='+a+']').onclick=fn;
 function fit(){
 if(!loaded)return;
 const ratio=canvas.width/canvas.height;
 for(const frame of frames){frame.style.width='';frame.style.height=''}
 const cell=frames[1],w=Math.min(cell.clientWidth,cell.clientHeight*ratio);
 for(const frame of frames){frame.style.width=w+'px';frame.style.height=w/ratio+'px'}
 }
 function init(){
 if(loaded||!(reference.naturalWidth||reference.videoWidth))return;
 loaded=true;const r=film?reference.videoWidth/reference.videoHeight:reference.naturalWidth/reference.naturalHeight;
 if(film)reference.currentTime=Math.min(snap.time,Math.max(0,reference.duration-.03));
 canvas.width=Math.round(1800*Math.min(1,r));canvas.height=Math.round(1800/Math.max(r,1));
 fit();redraw();
 }
 reference.onloadedmetadata=reference.onload=init;init();
 const ro=new ResizeObserver(fit);ro.observe(desk);
 function segment(s,p,q){
 ctx.globalCompositeOperation=s.color==='#ffffff'?'destination-out':'source-over';ctx.strokeStyle=s.color;ctx.lineCap='round';ctx.lineWidth=s.size*(p.f+q.f)/2;
 ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x+.001,q.y+.001);ctx.stroke();
 }
 function redraw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 for(const s of strokes)s.points.forEach((p,i)=>segment(s,s.points[i-1]||p,p));
 }
 function draw(e){
 if(!active||pointer!==e.pointerId)return;
 const r=canvas.getBoundingClientRect(),p={x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height,f:e.pointerType==='pen'?.35+e.pressure*1.4:1};
 segment(active,active.points.at(-1)||p,p);active.points.push(p);dirty=true;confirmExit=false;
 }
 canvas.onpointerdown=e=>{
 if(active||!loaded||e.button!==0)return;
 pointer=e.pointerId;canvas.setPointerCapture(pointer);
 active={points:[],color,size:+$('.brushes input').value*(color==='#ffffff'?5:1)};strokes.push(active);draw(e);
 };
 canvas.onpointermove=e=>{if(!active)return;const events=e.getCoalescedEvents?.();if(events?.length)events.forEach(draw);else draw(e)};
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{if(active){active=null;autosave()}};
 function undo(){if(active||!strokes.length)return;strokes.pop();redraw();dirty=true;autosave()}
 function key(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo()}}
 document.addEventListener('keydown',key);
 function flush(){if(dirty)storeSketch()}addEventListener('pagehide',flush);release=()=>{clearTimeout(saveDelay);removeEventListener('pagehide',flush);storeSketch=null;ro.disconnect();document.removeEventListener('keydown',key)};
 listen('undo',undo);
 listen('guides',e=>{desk.classList.toggle('guides');e.currentTarget.classList.toggle('on')});
 listen('trace',e=>{trace=!trace;desk.classList.toggle('trace',trace);e.currentTarget.textContent=trace?'对照':'描图';fit()});
 function choose(b,c){$('.brushes [data-act=erase]').classList.remove('on');root.querySelectorAll('.swatch').forEach(x=>x.classList.remove('on'));b.classList.add('on');color=c}
 root.querySelectorAll('.swatch').forEach(b=>b.onclick=()=>choose(b,b.dataset.color));
 listen('erase',e=>choose(e.currentTarget,'#ffffff'));
 const drawing=()=>({strokes,width:canvas.width,height:canvas.height,video:film?snap.id:null,time:film?snap.time:0});
 listen('review',()=>{if(!strokes.length)return toast('先在画板上画几笔，再回看过程');if(seconds&&!paused&&!ended)pause.click();window.Paper.replay(drawing(),pic(id))});
 listen('archive',()=>saveArt());
 async function saveArt(){
 if(!strokes.length)return toast('先画几笔再保存');
 const save=$('[data-act=archive]');save.disabled=true;
 try{await lab.archive(renderPaper().toDataURL('image/png'),'随堂临摹 · '+records[id].title,pic(id),Math.round((Date.now()-born)/1000),drawing());if(!save.isConnected)return;storeSketch();toast('已存入个人作品墙');save.textContent='已入墙 ✓'}catch{toast('作品墙写入失败，请使用导出保存');save.disabled=false}
 }
 function renderPaper(){
 if(!strokes.length){toast('在空白画板上落下第一笔，再导出画稿');return}
 const paper=document.createElement('canvas');paper.width=canvas.width;paper.height=canvas.height;
 const c=paper.getContext('2d');c.fillStyle='white';c.fillRect(0,0,paper.width,paper.height);c.drawImage(canvas,0,0);
 return paper;
 }
 listen('export',()=>{if(!strokes.length)return toast('请先落笔');const paper=renderPaper();
 const filename='线间速写-'+records[id].title+'-'+Date.now()+'.png';
 zoom.innerHTML='<div class="zoomtools"><a id="saveFile">下载 PNG</a><button id="returnBoard">返回画板</button></div><div class="print"><img alt="画稿预览"><p>也可以右键或长按图片另存</p></div>';
 const png=paper.toDataURL('image/png'),link=$('#saveFile');
 $('.print img').src=png;link.href=png;link.download=filename;
 link.onclick=()=>{if(dirty)storeSketch();dirty=false};
 $('#returnBoard').onclick=()=>zoom.close();
 zoom.setAttribute('aria-label','画稿导出预览');zoom.onclick=null;zoom.showModal();
 }); let left=seconds*1000,until=Date.now()+left,paused=false,ended=false;
 const pause=$('[data-act=pause]');
 function update(){
 if(paused||ended)return;
 left=Math.max(0,until-Date.now());const n=Math.ceil(left/1000);
 $('time').textContent=pad(Math.floor(n/60))+':'+pad(n%60);
 if(!n){ended=true;pause.textContent='再计一次';toast('时间到！可以继续画，也可以导出画稿。')}
 }
 pause.onclick=()=>{
 if(ended){ended=false;left=seconds*1000;paused=true}
 if(paused){until=Date.now()+left;pause.textContent='暂停'}else{left=Math.max(0,until-Date.now());pause.textContent='继续'}
 paused=!paused;update();
 };
 if(seconds){update();timer=setInterval(update,200)}else{pause.remove();$('time').textContent='自由'}
}



// 对位图层随原图等比缩放。
function studyOverlay(id){
 const [w,h,,,gesture,structure]=studies[id];
 return `<svg class="analysis" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="100%" height="100%" fill="#fffaf0"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${gesture}" pathLength="1" stroke="#ce3713" stroke-width="2.8"/><path d="${structure}" pathLength="1" stroke="#17608a" stroke-width="1.8"/></g></svg>`;
}
function analysisControls(id){
 const [,,credit,tip]=studies[id];
 return `${credit?'<p class="credit">'+credit+'</p>':''}<div class="modes" role="group" aria-label="分析图层">${['原作','结构叠加','只看结构'].map((s,i)=>'<button data-mode="'+i+'" aria-pressed="'+(i===0)+'">'+s+'</button>').join('')}</div><p class="hint" hidden>${tip}</p>`;
}
panel.addEventListener('click',e=>{
 const b=e.target.closest('[data-mode]');if(!b)return;
 const mode=b.dataset.mode;
 $('.view').dataset.layer=mode;$('.hint').hidden=mode==='0';
 root.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));
});

// 将两种资源命名映射到同一张图或同一条影片。
const fileKey=id=>assets[id].split('/').pop().slice(0,8);
function resolve(asset){
 const source=lab.source.find(x=>x.id===asset);
 const key=source?source.src.split('/').pop().slice(0,8):String(asset).slice(0,8);
 return Object.values(records).find(l=>fileKey(l.id)===key)?.id;
}
function sourceId(id){return lab.source.find(x=>x.src.includes(fileKey(id)))?.id}
function linksFor(l){
 const target=l.steps?'/practice/cinema':l.chapter==null?'/practice/anatomy':['/practice/line-lab','/practice/motion-line','/practice/feature-lab'][l.chapter];
 const name=l.steps?'沉浸影院':l.chapter==null?'大师解剖室':['线条实验室','动态线挑战','五官拆解'][l.chapter];
 const id=sourceId(l.id);
 let links=[[target,name]];
 if(l.steps)links.push(['/learn/video','视频目录']);
 else{
  links.push(['/practice/board','专业画板']);
  if(l.chapter==null)links.push(['/masters','作品详读']);
  else links.push(['/learn/'+['line','motion','features'][l.chapter],'知识点']);
 }
 return '<div class="related">'+links.map(([path,text])=>`<button data-jump="${path}" data-asset="${id}">${text} ↗</button>`).join('')+'</div>';
}
function jump(path,id,unit){
 if(zoom.open)zoom.close();if(panel.open)closePanel();if(panel.open)return;
 const state={reference:id,videoId:id,workId:id};
 if(path.startsWith('/learn/')&&path!='/learn/video'){
 const section=path.split('/').pop(),ls=lab.units[section]||[];
 state.unit=unit||ls.find(l=>l.images.includes(id))?.id||ls[0]?.id;
 }
 lab.go(path,state);
}
function stats(){return {done:state.done.length,saved:state.saved.length,draft:!!getSketch()}}
function switchView(name){
 for(const b of root.querySelectorAll('[data-view]')){
 const selected=b.dataset.view===name;
 b.setAttribute('aria-pressed',selected);$('#'+b.dataset.view).hidden=!selected;
 }
}
const tips={9:['眉眼的方向','先比较内外眼角的高低。低头时，上眼睑盖住了多少眼球？'],25:['衣袖的折线','肘内侧的短线挤在一起，外侧的轮廓却舒展开来。'],26:['握笔与用线','留意笔杆的倾角。把笔放低一点，试试侧锋铺出的灰面。']};
function focusPoint(id){
 const nodes=Array.from(root.querySelectorAll('[data-focus]'));
 nodes.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.focus)===id));
 $('.annotation small').textContent='观察点 0'+(nodes.findIndex(b=>+b.dataset.focus===id)+1)+' / 03';
 $('.annotation strong').textContent=tips[id][0];$('.annotation p').textContent=tips[id][1];
 $('.annotation button').onclick=()=>openRecord(id);
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.jump)jump(d.jump,d.asset);
 if(d.view)switchView(d.view);
 if(d.inspect!=null){
 const open=$('.points').hidden;$('.points').hidden=!open;b.setAttribute('aria-pressed',open);b.textContent=open?'− 收起观察点':'＋ 探索画面';
 if(open)focusPoint(9);
 }
 if(d.focus)focusPoint(+d.focus);
});
function search(){
 const groups=['全部','图解','知识点','作品','视频','工具'];
 const data=[
 ...lessons.map(l=>['图解',l.title,l.name,()=>openRecord(l.id,search),l.id,l.look]),
 ...Object.entries(lab.units).flatMap(([section,list])=>list.map(u=>['知识点',u.title,({motion:'速写动态',features:'速写五官',line:'速写用线'})[section],()=>jump('/learn/'+section,null,u.id),resolve(u.images[0]),u.intro])),
 ...works.map(([title,desc],id)=>['作品',title,studies[id][2]||'大师赏析',()=>openRecord(id,search),id,desc]),
 ...films.map(([title,time,id])=>['视频',title,time,()=>openRecord('v'+id,search),'v'+id]),
 ...lab.tools.map(t=>['工具',t.title,t.en,()=>jump(t.to),resolve(t.img),t.desc+(t.key==='trio'?' 3D 空间距离 灯光':t.key==='scene'?' 一点透视 视平线 街道':'')]),


 ['工具','随堂临摹','描图 · 草稿 · 辅助格',()=>setup(),26]
 ];
 show('搜索课程与工具','<div class="searchbar"><input type="search" autocomplete="off" aria-label="输入名称或关键词" placeholder="试试眼睛、动态、解剖室…"><div class="filters">'+groups.map((g,i)=>'<button aria-pressed="'+(!i)+'">'+g+'</button>').join('')+'</div></div><div class="results"></div>','searchBox');
 let group='全部';
 const list=$('.results'),field=$('.searchbar input');
 function filter(){
 const q=field.value.toLowerCase().trim().split(/\s+/);
 const rows=data.filter(([tag,name,sub,,id,more])=>(group==='全部'||group===tag)&&q.every(x=>(tag+name+sub+(more||'')).toLowerCase().includes(x)));
 list.replaceChildren();list.scrollTop=0;
 for(const [tag,name,sub,fn,id] of rows){
  const b=document.createElement('button');b.innerHTML=(id!=null?'<img src="'+pic(id)+'" alt="">':'<i>'+icon('pen')+'</i>')+'<span><strong></strong><small></small></span>'+icon('next');
  b.querySelector('strong').textContent=name;b.querySelector('small').textContent=tag+'　'+sub;b.onclick=fn;list.append(b);
 }
 if(!rows.length)list.textContent='没有找到匹配的内容，试试其他关键词。';
 }
 $('.filters').onclick=e=>{if(e.target.tagName!=='BUTTON')return;group=e.target.textContent;root.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));filter()};
 field.oninput=filter;field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.firstElementChild?.click()};filter();field.focus();
}
window.Paper={
 connect(api){lab=api},
 mount(node){node.append(host);host.dataset.docked='true';return()=>{document.body.append(host);host.dataset.docked='false'}},
 onRoute(){if(zoom.open)zoom.close();if(panel.open)closePanel()},
 isOpen:()=>panel.open,stats,search,favorites,resolve,
 setup:id=>setup(typeof id==='number'?id:null),start:()=>openRecord(resume()),progress:()=>index(),chapter:i=>index(i),
 open:id=>openRecord(id),fromAsset:id=>openRecord(resolve(id)),
 random:()=>openRecord(Math.floor(Math.random()*8)),structure:id=>{openRecord(id);$('[data-mode="1"]').click()},
 title:id=>records[id]?.title,tip:id=>records[id]?.task||records[id]?.look||'试着用几根长线画出眼前的动作。',
 resumeBoard:()=>{const d=getSketch();if(d)board(d.id,0,d.strokes);else setup()}
};

const lockObserver=new MutationObserver(()=>{host.dataset.lock=panel.open?'yes':'no'});
lockObserver.observe(panel,{attributes:true,attributeFilter:['open']});


// 快照与影片时间码只保存在当前设备，导出时只绘制学习者的笔迹。
function snapshotTitle(s){
 return s.kind==='trio'?'三人场景临摹':s.kind==='scene'?'场景速写临摹':s.kind==='film'?'示范定格 · '+pad(Math.floor(s.time/60))+':'+pad(Math.floor(s.time%60)):s.kind==='rig'?'3D 姿态临摹':'作品再练';
}
function restoreSnapshot(s){
 if(!s)return;
 const film=s.kind==='film';
 if(film&&!/^v[012]$/.test(s.id))return;
 if(!film&&!/^data:image\/(png|jpeg|webp|jpg|gif|bmp|avif);base64,/i.test(s.src))return;
 pictures.snap=film?pictures[s.id]:s.src;
 records.snap={id:'snap',name:'定格',title:snapshotTitle(s),snapshot:s};
 return true;
}
function launchSnapshot(s){if(restoreSnapshot(s))board('snap',0)}
function snapshotCanvas(input,kind){
 const paper=document.createElement('canvas'),scale=Math.min(1,1500/Math.max(input.width,input.height));
 paper.width=input.width*scale;paper.height=input.height*scale;
 const ctx=paper.getContext('2d');ctx.fillStyle='#f8f4eb';ctx.fillRect(0,0,paper.width,paper.height);
 ctx.drawImage(input,0,0,paper.width,paper.height);
 launchSnapshot({kind,src:paper.toDataURL('image/jpeg',.93)});
}
Object.assign(window.Paper,{
 perspective:src=>launchSnapshot({kind:'scene',src}),
 trio:c=>snapshotCanvas(c,'trio'),
 model:c=>snapshotCanvas(c,'rig'),
 revisit:src=>{const img=new Image();img.onload=()=>snapshotCanvas(img,'work');img.src=src},
 video:(id,time)=>launchSnapshot({kind:'film',id:resolve(id),time:Number.isFinite(time)?time:0})
});


// 回放源于真实笔迹点列，和画板使用同一坐标系，橡皮只影响线稿层。
window.Paper.replay=function replay(drawing,ref){
 const {strokes,width,height,video,time}=drawing;
 if(!strokes?.length){toast('先在画板上画几笔，再回看过程');return}
 zoom.onclick=null;
 zoom.setAttribute('aria-label','笔迹回放');
 zoom.innerHTML=`<div class="playback">
 <div class="pb-header"><strong>笔迹回放</strong><span id="pb-count"></span><button type="button" id="pb-close">返回　×</button></div>
 <div class="pb-space"><div class="pb-page">${video?'<video muted playsinline preload="auto"></video>':'<img alt="原图对照">'}<canvas aria-label="笔迹回放画面"></canvas></div></div>
 <div class="pb-bar"><button id="pb-toggle">播放</button><input type="range" id="pb-scrub" aria-label="笔迹位置" value="0" min="0" step="1">
 <button id="pb-speed" aria-label="切换回放速度">1×</button><label>原图<input type="range" min="0" max="100" value="28" aria-label="原图透明度" id="pb-alpha"></label></div></div>`;
 const cvs=$('.pb-page canvas'),space=$('.pb-space'),sheet=$('.pb-page'),ctx=cvs.getContext('2d'),image=sheet.firstElementChild;
 const seek=$('#pb-scrub'),toggle=$('#pb-toggle'),speed=$('#pb-speed'),count=$('#pb-count');
 cvs.width=width;cvs.height=height;
 if(video){image.onloadedmetadata=()=>image.currentTime=Math.min(time,Math.max(0,image.duration-.03));image.src=assets[video]}else image.src=ref;
 function fit(){
 const w=Math.min(space.clientWidth,space.clientHeight*width/height);
 sheet.style.width=w+'px';sheet.style.height=w*height/width+'px';
 }
 const observer=new ResizeObserver(fit);observer.observe(space);
 let total=0;const offsets=strokes.map(s=>(total+=s.points.length));seek.max=total;
 let drawn=0,line=0,raf=0,last=0,multiplier=1,pos=0;
 const rate=total/Math.min(30,Math.max(2.5,total/115));
 function paint(t){
 const dest=Math.min(total,Math.max(0,Math.floor(t)));
 if(dest<drawn){drawn=0;line=0;ctx.clearRect(0,0,width,height)}
 while(drawn<dest){
  while(offsets[line]<=drawn)line++;
  const s=strokes[line],j=drawn-(offsets[line-1]||0),q=s.points[j],p=s.points[j-1]||q;
  ctx.globalCompositeOperation=s.color==='#ffffff'?'destination-out':'source-over';
  ctx.lineCap='round';ctx.strokeStyle=s.color;ctx.lineWidth=s.size*(p.f+q.f)/2;
  ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x+.001,q.y+.001);ctx.stroke();drawn++;
 }
 count.textContent=(drawn?line+1:0)+' / '+strokes.length+' 笔';seek.value=drawn;
 }
 function stop(){cancelAnimationFrame(raf);raf=0;toggle.textContent=drawn>=total?'重播':'播放'}
 function tick(now){pos+=Math.min(120,now-last)*rate*multiplier/1000;last=now;paint(pos);if(drawn>=total)stop();else raf=requestAnimationFrame(tick)}
 function play(){if(drawn>=total){pos=0;paint(pos)}last=performance.now();toggle.textContent='暂停';raf=requestAnimationFrame(tick)}
 toggle.onclick=()=>raf?stop():play();
 seek.oninput=()=>{pos=+seek.value;paint(pos);stop()};
 speed.onclick=()=>{multiplier=multiplier===1?2:multiplier===2?.5:1;speed.textContent=multiplier+'×'};
 $('#pb-alpha').oninput=e=>image.style.opacity=e.target.value/100;
 $('#pb-close').onclick=()=>zoom.close();
 zoom.addEventListener('close',()=>{stop();observer.disconnect();image.onloadedmetadata=null;if(zoom.contains(sheet))zoom.replaceChildren();host.dataset.lock=panel.open?'yes':'no'},{once:true});
 zoom.showModal();host.dataset.lock='yes';fit();paint(total);stop();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play();
};

})();