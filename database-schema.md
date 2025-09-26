certificates table.
id	int	NO	PRI		auto_increment
internship_id	int	NO	MUL		
file_path	varchar(255)	NO			
file_name	varchar(255)	NO			
status	enum('submitted','approved','resubmit')	YES		submitted	
uploaded_at	datetime	NO	

internships table
id	int	NO	PRI		auto_increment
student_id	int	NO	MUL		
company_name	varchar(255)	NO			
role	varchar(255)	NO			
start_date	datetime	NO			
end_date	datetime	NO			
offer_letter_path	varchar(255)	YES			
status	enum('pending','ongoing','completed','approved')	YES		pending	
created_at	datetime	NO			

users table
id	int	NO	PRI		auto_increment
name	varchar(255)	NO			
email	varchar(255)	NO	UNI		
password_hash	varchar(255)	NO			
role	enum('student','admin')	NO		student	
created_at	datetime	NO			

work_logs table
id	int	NO	PRI		auto_increment
internship_id	int	NO	MUL		
log_date	datetime	NO			
hours_spent	decimal(4,2)	NO			
description	text	NO			
challenges	text	YES			
quality_score	decimal(3,2)	YES			
status	enum('submitted','approved','resubmit')	YES		submitted	
created_at	datetime	NO			