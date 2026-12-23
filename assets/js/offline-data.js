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
      "description": "Kết nối qua GitHub",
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
      "id": "gallery",
      "label": "Gallery",
      "title": "Through my lens",
      "image": "assets/images/natural-gallery.jpg",
      "imagePosition": "center",
      "maskOpacity": 0.18,
      "description": "Moments worth keeping",
      "action": {
        "type": "popup",
        "content": "content/gallery.html"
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
    "contact": "<div class=\"contact-layout\">\n  <div>\n    <h2 class=\"content-heading\">GitHub</h2>\n    <p>Xem mã nguồn hoặc trao đổi trong mục Issues của từng dự án.</p>\n    <a class=\"portfolio-button\" href=\"https://github.com/nduong07-xdcode\" target=\"_blank\" rel=\"noopener noreferrer\">Hồ sơ GitHub</a>\n  </div>\n</div>\n",
    "skills": "<div class=\"skill-intro\">\n  <span>Frontend → Backend</span><span>API → Database</span><span>Build → Deploy</span>\n</div>\n<div class=\"skill-groups\">\n  <section class=\"skill-group\">\n    <h2>Frontend</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/html-css.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>HTML & CSS</span></span\n        ><span class=\"skill-value\">95%</span>\n      </div>\n      <progress value=\"95\" max=\"100\" aria-label=\"HTML & CSS: 95%\">95%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/typescript.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>JavaScript / TypeScript</span></span\n        ><span class=\"skill-value\">90%</span>\n      </div>\n      <progress value=\"90\" max=\"100\" aria-label=\"JavaScript / TypeScript: 90%\">90%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/react.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>React / Next.js</span></span\n        ><span class=\"skill-value\">88%</span>\n      </div>\n      <progress value=\"88\" max=\"100\" aria-label=\"React / Next.js: 88%\">88%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/vue.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Vue / Nuxt</span></span\n        ><span class=\"skill-value\">82%</span>\n      </div>\n      <progress value=\"82\" max=\"100\" aria-label=\"Vue / Nuxt: 82%\">82%</progress>\n    </div>\n  </section>\n  <section class=\"skill-group\">\n    <h2>Backend</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/laravel.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>PHP / Laravel</span></span\n        ><span class=\"skill-value\">92%</span>\n      </div>\n      <progress value=\"92\" max=\"100\" aria-label=\"PHP / Laravel: 92%\">92%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/nodejs.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Node.js / NestJS</span></span\n        ><span class=\"skill-value\">85%</span>\n      </div>\n      <progress value=\"85\" max=\"100\" aria-label=\"Node.js / NestJS: 85%\">85%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/api.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>REST API / GraphQL</span></span\n        ><span class=\"skill-value\">88%</span>\n      </div>\n      <progress value=\"88\" max=\"100\" aria-label=\"REST API / GraphQL: 88%\">88%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/python.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Python / FastAPI</span></span\n        ><span class=\"skill-value\">75%</span>\n      </div>\n      <progress value=\"75\" max=\"100\" aria-label=\"Python / FastAPI: 75%\">75%</progress>\n    </div>\n  </section>\n  <section class=\"skill-group\">\n    <h2>Database & DevOps</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/database.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>MySQL / PostgreSQL</span></span\n        ><span class=\"skill-value\">88%</span>\n      </div>\n      <progress value=\"88\" max=\"100\" aria-label=\"MySQL / PostgreSQL: 88%\">88%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/mongodb.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Redis / MongoDB</span></span\n        ><span class=\"skill-value\">78%</span>\n      </div>\n      <progress value=\"78\" max=\"100\" aria-label=\"Redis / MongoDB: 78%\">78%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/docker.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Docker / Linux</span></span\n        ><span class=\"skill-value\">82%</span>\n      </div>\n      <progress value=\"82\" max=\"100\" aria-label=\"Docker / Linux: 82%\">82%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/cloud.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>CI/CD / Cloud</span></span\n        ><span class=\"skill-value\">76%</span>\n      </div>\n      <progress value=\"76\" max=\"100\" aria-label=\"CI/CD / Cloud: 76%\">76%</progress>\n    </div>\n  </section>\n  <section class=\"skill-group\">\n    <h2>Workflow & quality</h2>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/git.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Git & code review</span></span\n        ><span class=\"skill-value\">92%</span>\n      </div>\n      <progress value=\"92\" max=\"100\" aria-label=\"Git & code review: 92%\">92%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/testing.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Testing / PHPUnit / Vitest</span></span\n        ><span class=\"skill-value\">84%</span>\n      </div>\n      <progress value=\"84\" max=\"100\" aria-label=\"Testing / PHPUnit / Vitest: 84%\">84%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/figma.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>UI implementation / Figma</span></span\n        ><span class=\"skill-value\">85%</span>\n      </div>\n      <progress value=\"85\" max=\"100\" aria-label=\"UI implementation / Figma: 85%\">85%</progress>\n    </div>\n    <div class=\"skill-item\">\n      <div class=\"skill-label\">\n        <span class=\"skill-name\"\n          ><span class=\"skill-icon\"\n            ><img\n              src=\"assets/icons/accessibility.svg\"\n              width=\"16\"\n              height=\"16\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Performance & accessibility</span></span\n        ><span class=\"skill-value\">82%</span>\n      </div>\n      <progress value=\"82\" max=\"100\" aria-label=\"Performance & accessibility: 82%\">82%</progress>\n    </div>\n  </section>\n</div>\n<p class=\"skill-footer\">\n  I focus on maintainable code, fast experiences, and accessibility. These percentages illustrate\n  confidence levels in this demo profile; they are not formal certifications.\n</p>\n<p class=\"demo-note\">Portfolio demo · Illustrative content and figures</p>\n",
    "gallery": "<div class=\"gallery-filters\" aria-label=\"Filter gallery photos\">\n  <button class=\"gallery-filter\" type=\"button\" data-gallery-filter=\"all\" aria-pressed=\"true\">\n    All · 20\n  </button>\n  <button class=\"gallery-filter\" type=\"button\" data-gallery-filter=\"nature\" aria-pressed=\"false\">\n    Nature\n  </button>\n  <button class=\"gallery-filter\" type=\"button\" data-gallery-filter=\"spaces\" aria-pressed=\"false\">\n    Spaces\n  </button>\n  <button class=\"gallery-filter\" type=\"button\" data-gallery-filter=\"moments\" aria-pressed=\"false\">\n    Moments\n  </button>\n</div>\n<div class=\"photo-grid\">\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"0\"\n    data-category=\"nature\"\n    aria-label=\"View photo 1: Forest by the lake\"\n  >\n    <img\n      src=\"assets/images/gallery/01.jpg\"\n      alt=\"Forest by the lake\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Forest by the lake<small>01</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"1\"\n    data-category=\"nature\"\n    aria-label=\"View photo 2: The emerald stream\"\n  >\n    <img\n      src=\"assets/images/gallery/02.jpg\"\n      alt=\"The emerald stream\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>The emerald stream<small>02</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"2\"\n    data-category=\"nature\"\n    aria-label=\"View photo 3: A day by the sea\"\n  >\n    <img\n      src=\"assets/images/gallery/03.jpg\"\n      alt=\"A day by the sea\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>A day by the sea<small>03</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"3\"\n    data-category=\"nature\"\n    aria-label=\"View photo 4: Into the green\"\n  >\n    <img\n      src=\"assets/images/gallery/04.jpg\"\n      alt=\"Into the green\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Into the green<small>04</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"4\"\n    data-category=\"nature\"\n    aria-label=\"View photo 5: Above the clouds\"\n  >\n    <img\n      src=\"assets/images/gallery/05.jpg\"\n      alt=\"Above the clouds\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Above the clouds<small>05</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"5\"\n    data-category=\"nature\"\n    aria-label=\"View photo 6: The quiet coastline\"\n  >\n    <img\n      src=\"assets/images/gallery/06.jpg\"\n      alt=\"The quiet coastline\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>The quiet coastline<small>06</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"6\"\n    data-category=\"spaces\"\n    aria-label=\"View photo 7: Morning coffee\"\n  >\n    <img\n      src=\"assets/images/gallery/07.jpg\"\n      alt=\"Morning coffee\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Morning coffee<small>07</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"7\"\n    data-category=\"spaces\"\n    aria-label=\"View photo 8: White rooftops\"\n  >\n    <img\n      src=\"assets/images/gallery/08.jpg\"\n      alt=\"White rooftops\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>White rooftops<small>08</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"8\"\n    data-category=\"nature\"\n    aria-label=\"View photo 9: Touching the sky\"\n  >\n    <img\n      src=\"assets/images/gallery/09.jpg\"\n      alt=\"Touching the sky\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Touching the sky<small>09</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"9\"\n    data-category=\"spaces\"\n    aria-label=\"View photo 10: The empty street\"\n  >\n    <img\n      src=\"assets/images/gallery/10.jpg\"\n      alt=\"The empty street\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>The empty street<small>10</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"10\"\n    data-category=\"spaces\"\n    aria-label=\"View photo 11: The old bicycle\"\n  >\n    <img\n      src=\"assets/images/gallery/11.jpg\"\n      alt=\"The old bicycle\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>The old bicycle<small>11</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"11\"\n    data-category=\"moments\"\n    aria-label=\"View photo 12: A touch of spring\"\n  >\n    <img\n      src=\"assets/images/gallery/12.jpg\"\n      alt=\"A touch of spring\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>A touch of spring<small>12</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"12\"\n    data-category=\"nature\"\n    aria-label=\"View photo 13: Forest in the morning light\"\n  >\n    <img\n      src=\"assets/images/gallery/13.jpg\"\n      alt=\"Forest in the morning light\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Forest in the morning light<small>13</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"13\"\n    data-category=\"moments\"\n    aria-label=\"View photo 14: The moment keeper\"\n  >\n    <img\n      src=\"assets/images/gallery/14.jpg\"\n      alt=\"The moment keeper\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>The moment keeper<small>14</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"14\"\n    data-category=\"moments\"\n    aria-label=\"View photo 15: A taste of summer\"\n  >\n    <img\n      src=\"assets/images/gallery/15.jpg\"\n      alt=\"A taste of summer\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>A taste of summer<small>15</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"15\"\n    data-category=\"moments\"\n    aria-label=\"View photo 16: A moment to pause\"\n  >\n    <img\n      src=\"assets/images/gallery/16.jpg\"\n      alt=\"A moment to pause\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>A moment to pause<small>16</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"16\"\n    data-category=\"moments\"\n    aria-label=\"View photo 17: Dreams in sunlight\"\n  >\n    <img\n      src=\"assets/images/gallery/17.jpg\"\n      alt=\"Dreams in sunlight\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Dreams in sunlight<small>17</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"17\"\n    data-category=\"nature\"\n    aria-label=\"View photo 18: Blooming under blue skies\"\n  >\n    <img\n      src=\"assets/images/gallery/18.jpg\"\n      alt=\"Blooming under blue skies\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Blooming under blue skies<small>18</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"18\"\n    data-category=\"nature\"\n    aria-label=\"View photo 19: Sunrise over the fields\"\n  >\n    <img\n      src=\"assets/images/gallery/19.jpg\"\n      alt=\"Sunrise over the fields\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>Sunrise over the fields<small>19</small></span>\n  </button>\n  <button\n    class=\"photo-tile\"\n    type=\"button\"\n    data-photo=\"19\"\n    data-category=\"moments\"\n    aria-label=\"View photo 20: A night of music\"\n  >\n    <img\n      src=\"assets/images/gallery/20.jpg\"\n      alt=\"A night of music\"\n      loading=\"lazy\"\n      decoding=\"async\"\n      width=\"800\"\n      height=\"1000\"\n    /><span>A night of music<small>20</small></span>\n  </button>\n</div>\n<p class=\"demo-note\">A collection of moments and places.</p>\n",
    "projects": "<div class=\"project-toolbar\">\n  <p>Bốn dự án học máy</p>\n  <div class=\"project-nav\">\n    <button class=\"icon-button\" type=\"button\" data-project-step=\"-1\" aria-label=\"Dự án trước\">←</button>\n    <button class=\"icon-button\" type=\"button\" data-project-step=\"1\" aria-label=\"Dự án tiếp theo\">→</button>\n  </div>\n</div>\n<div class=\"project-track\" tabindex=\"0\" aria-label=\"Danh sách dự án\"></div>\n<p class=\"project-counter\" aria-live=\"polite\">01 / 04</p>\n",
    "more": "<div class=\"more-layout\">\n  <div>\n    <img src=\"assets/images/gallery/07.jpg\" alt=\"A quiet coffee corner\" />\n    <p class=\"eyebrow\" style=\"margin-top: 16px\">Small things, good days.</p>\n    <h2 class=\"content-heading\">The things that<br />keep me curious.</h2>\n    <p class=\"popup-note\">\n      A few notes on work, habits, and inspiration — a glimpse of the person behind the code.\n    </p>\n  </div>\n  <ul class=\"journal-list\">\n    <li>\n      <small>NOTES / 01</small>\n      <h3>Less, but better</h3>\n      <p>\n        Every interface element should have a reason to exist. Start by removing what does not need\n        to be there.\n      </p>\n    </li>\n    <li>\n      <small>HABITS / 02</small>\n      <h3>A little, every day</h3>\n      <p>\n        Read a few pages, write down something new, and take a moment to revisit an old piece of\n        code.\n      </p>\n    </li>\n    <li>\n      <small>INSPIRATION / 03</small>\n      <h3>Look beyond the screen</h3>\n      <p>The light, textures, and rhythm of a street can be the beginning of a new idea.</p>\n    </li>\n  </ul>\n</div>\n<p class=\"demo-note\">Portfolio demo · Illustrative content and figures</p>\n"
  }
};
