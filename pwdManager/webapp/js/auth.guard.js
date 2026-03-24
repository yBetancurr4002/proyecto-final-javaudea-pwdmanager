const requireAuth = async () => {
 try {
 const { user } = await API.me();
 const el = document.getElementById('navbar-username');
 if (el) el.textContent = user.username;
 return user;
 } catch {
 window.location.href = '/login.html';
 }
};
const requireGuest = async () => {
 try {
 await API.me();
 window.location.href = '/dashboard.html';
 } catch {
 // sin credenciales válidas en memoria, puede continuar
 }
};