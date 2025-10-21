let h = +prompt("ساعت کاری را وارد کنید.");

let t = +prompt("مالیت را وارد کنید.");

let d = prompt(".مدرک تحصیلی را وارد کنید");

let r = 1;
if (d === "diploma") {
  r = 170000;
} else if (d === "bachelor") {
  r === 190000;
} else if (d === "master") {
  r === 210000;
} else if (d === "php") {
  r === 300000;
} else {
  console.log("error");
}

let rt = r * (t / 100);

let s = (r - rt) * h;

console.log(s);
