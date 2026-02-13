const menu=document.querySelector(".menu");
const toggle=document.querySelector(".toggle");
toggle.addEventListener("click",()=>{
  menu.classList.toggle("active");
})
const links = document.querySelectorAll('.menu li a');
links.forEach(link => {
  link.addEventListener('click', () => {
    localStorage.setItem(link.innerText, 'visited'); // บันทึกว่าคลิกแล้ว
  });
  
  // ตรวจสอบเมื่อโหลดหน้าใหม่
  if(localStorage.getItem(link.innerText) === 'visited') {
    link.style.boxShadow = "0 0 15px #fff"; // เพิ่มแสงเรืองรอง
  }
});