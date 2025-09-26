let userImg = "img/download (2).jpg";
let titel = "الشيخ خالد عبدالله ";
let mintLeft = 45;
let textPost = "استغفر الله واتوب أليه";
let meadiPost = "img/download (2).jpg";

let userName = `
 <div class="post card">
            <div class="head-post">
              <div class="info-post">
                <div class="img-user-post">
                  <img src="${userImg}" alt="" />
                </div>
                <div class="name-user-post">
                  <span class="name"> ${titel} </span>
                  <span class="date-post"> ${mintLeft} د </span>
                </div>
              </div>

              <div class="button-post">
                <span class="button-post-more"
                  ><i class="fa-solid fa-ellipsis-vertical"></i
                ></span>
                <span class="button-post-exit"
                  ><i class="fa-solid fa-xmark"></i
                ></span>
              </div>
            </div>

            <div class="main-post">
              <div class="post-text">
                <p class="text"> ${textPost} </p>
              </div>

              <div class="media-post">
                <img src="  ${meadiPost}    " alt="" />
                <!-- <video
                  src="vido/سورة الكوثر -تعليم القرآن للأطفال -أحلى قرائة لسورة الكوثر - قناة داوود Quran for Kids - Al Kawthar.mp4"
                  controls
                ></video> -->
              </div>
            </div>

            <div class="foot-post">
              <span> <i class="fa-regular fa-heart"></i> اعجبني </span>
              <span> <i class="fa-regular fa-comment-dots"></i> تعليق </span>
              <span>
                <i class="fa-regular fa-share-from-square"></i> مشاركة
              </span>
            </div>
          </div>



`;

// document.addEventListener("DOMContentLoaded", function () {
//   document.getElementById("home").insertAdjacentHTML("beforeend", postTemplate);
// });