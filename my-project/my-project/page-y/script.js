const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// ฟังก์ชันสำหรับสุ่มตำแหน่ง (หนีเมาส์/นิ้ว)
function moveButton() {
  const newX = Math.floor(Math.random() * (questionContainer.offsetWidth - noBtn.offsetWidth));
  const newY = Math.floor(Math.random() * (questionContainer.offsetHeight - noBtn.offsetHeight));

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

// ฟังก์ชันหลักเมื่อเลือก "Yes" (ใช้ร่วมกันทั้งปุ่ม Yes จริง และปุ่ม No ที่โดนแก้)
function handleYesAction() {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
}

// 1. สำหรับคอมพิวเตอร์ (หนีเมื่อเมาส์ชี้)
noBtn.addEventListener("mouseover", moveButton);

// 2. สำหรับมือถือ (หนีเมื่อนิ้วแตะ)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); // กันไม่ให้ถือว่าเป็นการคลิกทันที
  moveButton();
});

// 3. เมื่อคลิกโดนปุ่ม No สำเร็จ (เปลี่ยน No เป็น Yes กวนๆ)
noBtn.addEventListener("click", () => {
  noBtn.textContent = "Yes"; // เปลี่ยนข้อความปุ่ม
  noBtn.style.backgroundColor = "#ff6b81"; // เปลี่ยนสีให้เหมือนปุ่ม Yes
  
  alert("ว้าา เสียดายจังเลือก No ไม่ได้... งั้นเลือก Yes แทนละกันเนอะ! ❤️");
  
  handleYesAction(); // พาไปหน้าจบสมหวังทันที
});

// 4. ปุ่ม Yes ปกติ
yesBtn.addEventListener("click", handleYesAction);