fetch("http://localhost:4000/api/kpi")
.then(res => res.json())
.then(data => {
  document.getElementById("users").innerText = data.users;
  document.getElementById("orders").innerText = data.orders;
  document.getElementById("revenue").innerText = data.revenue + " FCFA";
  document.getElementById("mrr").innerText = data.mrr;
  document.getElementById("gmv").innerText = data.gmv;
});
