(window.Portfolio ||= {}).offlineData = {
  "site": {
    "title": "NDuong · Dự án cá nhân",
    "description": "Hồ sơ dự án cá nhân của NDuong.",
    "name": "NDuong",
    "avatar": "img/nd.jpg",
    "avatarAlt": "Ảnh NDuong",
    "callToAction": "KHÁM PHÁ",
    "colors": {
      "page": "#171314",
      "surface": "#241c1d",
      "ink": "#f2e8e1",
      "muted": "#bdaaa3",
      "accent": "#c77868",
      "line": "#493232"
    },
    "animation": {
      "orbitSeconds": 60,
      "openingSeconds": 1,
      "previewReturnMs": 1000,
      "previewCrossfadeSeconds": 0.7,
      "waveMs": 4000
    },
    "popup": {
      "maxWidth": 800,
      "maxHeight": 760
    },
    "backgroundWords": [
      "PYTHON / FASTAPI",
      "SCIKIT-LEARN",
      "SUPPORT VECTOR MACHINE",
      "RANDOM FOREST",
      "DATA VISUALIZATION",
      "PM2.5 FORECAST",
      "MOVIELENS",
      "GIT / GITHUB",
      "HTML / CSS"
    ]
  },
  "items": [
    {
      "id": "about",
      "label": "About me",
      "title": "About me",
      "image": "img/nd.jpg",
      "imagePosition": "50% 35%",
      "maskOpacity": 0.25,
      "description": "Giới thiệu",
      "action": {
        "type": "popup",
        "content": "content/about.html"
      }
    },
    {
      "id": "contact",
      "label": "Contact",
      "title": "Liên hệ",
      "image": "assets/images/natural-contact.jpg",
      "imagePosition": "center",
      "maskOpacity": 0.3,
      "description": "Điện thoại, Gmail và GitHub",
      "action": {
        "type": "popup",
        "content": "content/contact.html"
      }
    },
    {
      "id": "skills",
      "label": "Skills",
      "title": "Skills & craft",
      "image": "assets/images/natural-skills.jpg",
      "imagePosition": "center",
      "maskOpacity": 0.3,
      "description": "The tools behind the craft",
      "action": {
        "type": "popup",
        "content": "content/skills.html"
      }
    },
    {
      "id": "projects",
      "label": "Projects",
      "title": "Dự án cá nhân",
      "image": "assets/images/natural-projects.jpg",
      "imagePosition": "center",
      "maskOpacity": 0.3,
      "description": "Ứng dụng học máy",
      "action": {
        "type": "popup",
        "content": "content/projects.html"
      }
    },
    {
      "id": "more",
      "label": "More",
      "title": "Beyond the code",
      "image": "assets/images/natural-more.jpg",
      "imagePosition": "center",
      "maskOpacity": 0.26,
      "description": "More to discover",
      "action": {
        "type": "popup",
        "content": "content/more.html"
      }
    }
  ],
  "portfolio": {
    "name": "NDuong",
    "bio": "Hồ sơ dự án cá nhân của NDuong, gồm các ứng dụng học máy về phân loại dữ liệu, dự báo chất lượng không khí và gợi ý phim.",
    "projects": [
      {
        "title": "Iris SVM",
        "category": "Phân loại",
        "description": "Phân loại ba loài hoa Iris bằng SVM từ bốn số đo của đài hoa và cánh hoa.",
        "repo": "https://github.com/nduong07-xdcode/ND-SVM-V2",
        "demo": ""
      },
      {
        "title": "Breast Cancer SVM Studio",
        "category": "Phân loại",
        "description": "So sánh các kernel RBF, Linear và Polynomial trên bộ dữ liệu Breast Cancer Wisconsin.",
        "repo": "https://github.com/nduong07-xdcode/HMNC_DA2_SVM",
        "demo": ""
      },
      {
        "title": "Khí Quyển",
        "category": "Dự báo",
        "description": "Dự báo PM2.5 sau một giờ cho 12 trạm quan trắc tại Bắc Kinh bằng Random Forest, Voting và Stacking.",
        "repo": "https://github.com/nduong07-xdcode/HMNC_DA3_RT",
        "demo": "https://hmnc-da3-rt-api.onrender.com"
      },
      {
        "title": "MovieMatch",
        "category": "Gợi ý",
        "description": "Khám phá và lưu phim yêu thích, nhận gợi ý từ dữ liệu MovieLens theo mô hình tương đồng.",
        "repo": "https://github.com/nduong07-xdcode/HMNC_DA4",
        "demo": ""
      }
    ]
  },
  "sections": {
    "about": "<div class=\"about-layout\">\n  <img class=\"about-photo\" src=\"img/nd.jpg\" alt=\"Ảnh NDuong\" />\n  <div class=\"about-copy\">\n    <h2 class=\"content-heading\" data-profile-name></h2>\n    <p data-profile-bio></p>\n  </div>\n</div>\n",
    "contact": "<div class=\"contact-layout\">\n  <img class=\"contact-photo\" src=\"img/nd.jpg\" alt=\"Ảnh Đoàn Nguyễn Dương\" />\n  <div>\n    <h2 class=\"content-heading\">Đoàn Nguyễn Dương</h2>\n    <dl class=\"contact-info\">\n      <div>\n        <dt>Điện thoại</dt>\n        <dd><a href=\"tel:+84393800730\">0393800730</a></dd>\n      </div>\n      <div>\n        <dt>Gmail</dt>\n        <dd><a href=\"mailto:Dngduong102@gmail.com\">Dngduong102@gmail.com</a></dd>\n      </div>\n      <div>\n        <dt>GitHub</dt>\n        <dd><a href=\"https://github.com/nduong07-xdcode\" target=\"_blank\" rel=\"noopener noreferrer\">nduong07-xdcode</a></dd>\n      </div>\n    </dl>\n  </div>\n</div>\n",
    "skills": "<div class=\"skill-intro\">\n  <span>Frontend → Backend</span><span>API → Database</span><span>Build → Deploy</span>\n</div>\n<div class=\"skill-groups\">\n  <section class=\"skill-group\">\n    <h2>Frontend</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/html-css.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>HTML & CSS</span></span\n        ><span class=\"skill-value\">95%</span>\n      </div>\n      <progress value=\"95\" max=\"100\" aria-label=\"HTML & CSS: 95%\">95%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/typescript.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>JavaScript / TypeScript</span></span\n        ><span class=\"skill-value\">90%</span>\n      </div>\n      <progress value=\"90\" max=\"100\" aria-label=\"JavaScript / TypeScript: 90%\">90%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/react.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>React / Next.js</span></span\n        ><span class=\"skill-value\">88%</span>\n      </div>\n      <progress value=\"88\" max=\"100\" aria-label=\"React / Next.js: 88%\">88%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/vue.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Vue / Nuxt</span></span\n        ><span class=\"skill-value\">82%</span>\n      </div>\n      <progress value=\"82\" max=\"100\" aria-label=\"Vue / Nuxt: 82%\">82%</progress>\n    </div>\n  </section>\n  <section class=\"skill-group\">\n    <h2>Backend</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/laravel.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>PHP / Laravel</span></span\n        ><span class=\"skill-value\">92%</span>\n      </div>\n      <progress value=\"92\" max=\"100\" aria-label=\"PHP / Laravel: 92%\">92%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/nodejs.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Node.js / NestJS</span></span\n        ><span class=\"skill-value\">85%</span>\n      </div>\n      <progress value=\"85\" max=\"100\" aria-label=\"Node.js / NestJS: 85%\">85%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/api.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>REST API / GraphQL</span></span\n        ><span class=\"skill-value\">88%</span>\n      </div>\n      <progress value=\"88\" max=\"100\" aria-label=\"REST API / GraphQL: 88%\">88%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/python.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Python / FastAPI</span></span\n        ><span class=\"skill-value\">75%</span>\n      </div>\n      <progress value=\"75\" max=\"100\" aria-label=\"Python / FastAPI: 75%\">75%</progress>\n    </div>\n  </section>\n  <section class=\"skill-group\">\n    <h2>Database & DevOps</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/database.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>MySQL / PostgreSQL</span></span\n        ><span class=\"skill-value\">88%</span>\n      </div>\n      <progress value=\"88\" max=\"100\" aria-label=\"MySQL / PostgreSQL: 88%\">88%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/mongodb.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Redis / MongoDB</span></span\n        ><span class=\"skill-value\">78%</span>\n      </div>\n      <progress value=\"78\" max=\"100\" aria-label=\"Redis / MongoDB: 78%\">78%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/docker.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Docker / Linux</span></span\n        ><span class=\"skill-value\">82%</span>\n      </div>\n      <progress value=\"82\" max=\"100\" aria-label=\"Docker / Linux: 82%\">82%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/cloud.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>CI/CD / Cloud</span></span\n        ><span class=\"skill-value\">76%</span>\n      </div>\n      <progress value=\"76\" max=\"100\" aria-label=\"CI/CD / Cloud: 76%\">76%</progress>\n    </div>\n  </section>\n  <section class=\"skill-group\">\n    <h2>Workflow & quality</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/git.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Git & code review</span></span\n        ><span class=\"skill-value\">92%</span>\n      </div>\n      <progress value=\"92\" max=\"100\" aria-label=\"Git & code review: 92%\">92%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/testing.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Testing / PHPUnit / Vitest</span></span\n        ><span class=\"skill-value\">84%</span>\n      </div>\n      <progress value=\"84\" max=\"100\" aria-label=\"Testing / PHPUnit / Vitest: 84%\">84%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/figma.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>UI implementation / Figma</span></span\n        ><span class=\"skill-value\">85%</span>\n      </div>\n      <progress value=\"85\" max=\"100\" aria-label=\"UI implementation / Figma: 85%\">85%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/accessibility.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Performance & accessibility</span></span\n        ><span class=\"skill-value\">82%</span>\n      </div>\n      <progress value=\"82\" max=\"100\" aria-label=\"Performance & accessibility: 82%\">82%</progress>\n    </div>\n  </section>\n</div>\n<p class=\"skill-footer\">\n  I focus on maintainable code, fast experiences, and accessibility. These percentages illustrate\n  confidence levels in this demo profile; they are not formal certifications.\n</p>\n<p class=\"demo-note\">Portfolio demo · Illustrative content and figures</p>\n",
    "projects": "<div class=\"project-toolbar\">\n  <p>Bốn dự án học máy</p>\n  <div class=\"project-nav\">\n    <button class=\"icon-button\" type=\"button\" data-project-step=\"-1\" aria-label=\"Dự án trước\">←</button>\n    <button class=\"icon-button\" type=\"button\" data-project-step=\"1\" aria-label=\"Dự án tiếp theo\">→</button>\n  </div>\n</div>\n<div class=\"project-track\" tabindex=\"0\" aria-label=\"Danh sách dự án\"></div>\n<p class=\"project-counter\" aria-live=\"polite\">01 / 04</p>\n",
    "more": "<div class=\"more-layout\">\n  <div>\n    <img src=\"assets/images/coffee-corner.jpg\" alt=\"A quiet coffee corner\" />\n    <p class=\"eyebrow\" style=\"margin-top: 16px\">Small things, good days.</p>\n    <h2 class=\"content-heading\">The things that<br />keep me curious.</h2>\n    <p class=\"popup-note\">\n      A few notes on work, habits, and inspiration — a glimpse of the person behind the code.\n    </p>\n  </div>\n  <ul class=\"journal-list\">\n    <li>\n      <small>NOTES / 01</small>\n      <h3>Less, but better</h3>\n      <p>\n        Every interface element should have a reason to exist. Start by removing what does not need\n        to be there.\n      </p>\n    </li>\n    <li>\n      <small>HABITS / 02</small>\n      <h3>A little, every day</h3>\n      <p>\n        Read a few pages, write down something new, and take a moment to revisit an old piece of\n        code.\n      </p>\n    </li>\n    <li>\n      <small>INSPIRATION / 03</small>\n      <h3>Look beyond the screen</h3>\n      <p>The light, textures, and rhythm of a street can be the beginning of a new idea.</p>\n    </li>\n  </ul>\n</div>\n<p class=\"demo-note\">Portfolio demo · Illustrative content and figures</p>\n"
  }
};
