# Cohort 51: Code-Learning Platform

Cohort 51 is a React-based platform that allows users to coordinate learning sessions and grow their programming skills. It also makes it easier for any teacher to coordinate their sessions with their students.

## Outline

As it currently stands, this is the current layout of the project:

- Login Page(LoginPage, AuthLayout, RoleToggle)
- Registration Page(RegistrationPage, AuthLayout, RoleToggle)

Learner Section:
- Home - _Pending_
- Live Sessions(LearnerLiveSessionsPage + Navbar + LiveSessions[ CodeEditor ])
- Learning (LearnerNotesPage + Navbar + TopBar + PageHeader + PersonalNotes[ConfirmDialog, ExpandableText] + usePersonalNotes + useAnnouncements + useTheme)
- Announcements (LearnerAnnouncementsPage + Navbar + TopBar + AnnouncementCard + useAnnouncements + useTheme)

Mentor Section:
- Class - _Pending_
- Homework - _Pending_
- Live Session - _Pending_
- Learner Notes -  _Pending_
- Announcements - _Pending_

Technologies:

Frontend: React(Javascript + Oxlint)
Styling: CSS (.module.css -> all styling in one/two files)
Testing: Jest
Authentication: Firebase(?)
Backend: Firebase(?)
Hosting: ???
Database: ???

What, ideally, doeas the final product look like?

Access will be granted to a mentor, who will then be allowed to sign up on Cohort 51. There will be an onboarding process that gives a quick explanation on the different tabs and their purpose. Mentors will be given a reference number(Something similar to RFID?) and then they can give that to their students. Any time a student joins, their information will be updated on that specific mentor's side, along with their current progress(as a new student everything should be zero).

Now, mentors are able to perform certain tasks:

- View a dashboard the current progress of all the students
- Write announcements and send it to the students
- Assign questions to each of the students
- Give specific questions to a learner during a live session to solve
- Create notes on specific topics/concepts for the students to learner

Students that sign in using the reference number will also be granted access to certain features:

- View dashboard on the current status of their own work
- Complete questions provided by the mentor
- Complete questions for a live session where the screen is being shared
- View announcements sent by the mentor and comment on it
- Go through notes provided by the mentor + upload your own notes

This product is successful if all of these tasks are able to be performed.

Concerns/Upcoming Challenges:

- Authentication of the mentors and students
- Database needs to keep the information of mentors, students, and their work progress
- Messaging system between mentor and students
- There should be minimal lag between a mentor assign a question and student receiving it during a live session
- Page routes need to be protected and only accessible after signing up
- Coding problems need to be correct and verified
- Test cases for each question need to be verified