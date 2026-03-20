<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Student Dashboard</title>
<link rel="stylesheet" href="style.css">

<!-- <style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family: "Segoe UI", sans-serif;
}

body{
background:#f1f5f9;
display:flex;
justify-content:center;
}
.container{
width:370px;
background:white;
min-height:100vh;
padding:20px;
}

/* HEADER */

.header{
display:flex;
justify-content:space-between;
align-items:center;
margin-bottom:20px;
}

.header h3{
font-size:18px;
}

.icons{
display:flex;
align-items:center;
gap:12px;
}

.avatar{
width:32px;
height:32px;
border-radius:50%;
background:#ddd;
}

/* CARDS */

.grid{
display:grid;
grid-template-columns:1fr 1fr;
gap:15px;
}

.card{
background:#f8fafc;
padding:15px;
border-radius:12px;
box-shadow:0 4px 10px rgba(0,0,0,0.05);
}

.card h4{
font-size:14px;
margin-bottom:8px;
}

/* ATTENDANCE CIRCLE */

.progress{
width:80px;
height:80px;
border-radius:50%;
border:7px solid #3b82f6;
display:flex;
align-items:center;
justify-content:center;
font-weight:bold;
color:#3b82f6;
margin:auto;
}

/* UPCOMING EXAM */

.exam{
margin-top:12px;
}

/* SECTION TITLES */

.section-title{
margin-top:25px;
font-weight:600;
display:flex;
justify-content:space-between;
font-size:15px;
}

/* CLASS CARD */

.class-card{
background:white;
padding:15px;
border-radius:12px;
margin-top:10px;
box-shadow:0 5px 12px rgba(0,0,0,0.08);
border-left:4px solid #3b82f6;
}

.small{
font-size:12px;
color:gray;
}

/* QUICK ACTIONS */

.actions{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:12px;
margin-top:12px;
}

.action{
background:#f1f5f9;
padding:12px;
border-radius:10px;
text-align:center;
font-size:12px;
}

/* ANNOUNCEMENTS */

.announcement{
background:white;
border-radius:10px;
padding:12px;
margin-top:10px;
box-shadow:0 4px 10px rgba(0,0,0,0.05);
}


</style> -->
</head>

<body>

<div class="container">

<!-- HEADER -->

<div class="header">

<h3>Hi, Alex</h3>

<div class="icons">
🔔
<div class="avatar"></div>
</div>

</div>

<!-- TOP CARDS -->

<div class="grid">

<div class="card">
<h4>Attendance</h4>

<div class="progress">87%</div>

<p class="small" style="text-align:center;margin-top:6px;">
Keep it above 80%
</p>

</div>

<div class="card">

<h4>Notifications</h4>

<h2 style="color:#3b82f6;">03</h2>

<p class="small">New Alerts</p>

<div class="exam">
<p class="small">Upcoming Exam</p>
<b>Data Structures</b>
</div>

</div>

</div>

<!-- TODAY HIGHLIGHT -->

<div class="section-title">
<span>Today's Highlight</span>
<span class="small">Full Timetable</span>
</div>

<div class="class-card">

<p class="small">Next Class - Starts in 12m</p>

<h4>CS402: Software Engineering Architecture</h4>

<p class="small">Block C • Room 304</p>

<p class="small">
Prof. Sarah Jenkins
<span style="float:right;">09:30 - 11:00 AM</span>
</p>

</div>

<!-- QUICK ACTIONS -->

<div class="section-title">Quick Actions</div>

<div class="actions">

<div class="action">📋<br>Attendance</div>

<div class="action">📅<br>Timetable</div>

<div class="action">🔔<br>Alerts</div>

<div class="action">↩<br>Logout</div>

</div>

<!-- ANNOUNCEMENTS -->

<div class="section-title">Recent Announcements</div>

<div class="announcement">
Final Project Submission Date
<p class="small">Academic • 2h ago</p>
</div>

</div>

</body>
</html>
