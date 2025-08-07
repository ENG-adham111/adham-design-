// الوضع الليلي/النهاري
document.getElementById("mode-toggle").addEventListener("click", function() {
  const body = document.body;
  const isDark = body.classList.contains("dark");
  body.classList.toggle("dark");
  body.classList.toggle("light");
  this.textContent = isDark ? "🌙 الوضع الليلي" : "☀️ الوضع النهاري";
});

// تسجيل الدخول
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const loginError = document.getElementById("login-error");

  if (username === "admin" && password === "1234") {
    document.getElementById("login-section").classList.add("hidden");
    document.getElementById("order-section").classList.remove("hidden");
  } else {
    loginError.textContent = "❌ اسم المستخدم أو كلمة المرور غير صحيحة";
  }
}

// إرسال الأوردر إلى واتساب
function submitOrder() {
  const name = document.getElementById("order-name").value.trim();
  const phone = document.getElementById("order-phone").value.trim();
  const address = document.getElementById("order-address").value.trim();
  const details = document.getElementById("order-details").value.trim();
  const successMsg = document.getElementById("order-success");

  if (name && phone && address && details) {
    const message = `🚀 طلب أوردر جديد:\n\n👤 الاسم: ${name}\n📞 رقم الهاتف: ${phone}\n📍 العنوان: ${address}\n📝 التفاصيل: ${details}`;
    const phoneNumber = "201091569465";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    successMsg.textContent = "✅ تم تجهيز الرسالة لإرسالها عبر واتساب.";
    successMsg.style.color = "green";
  } else {
    successMsg.textContent = "⚠️ يرجى ملء جميع الحقول.";
    successMsg.style.color = "red";
  }
}
