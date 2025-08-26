CREATE TABLE Users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL);
CREATE TABLE Family (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL);
CREATE TABLE FamilyMembers (id SERIAL PRIMARY KEY, family_id INT REFERENCES Family(id), user_id INT REFERENCES Users(id), role VARCHAR(50));
CREATE TABLE Events (id SERIAL PRIMARY KEY, family_id INT REFERENCES Family(id), title VARCHAR(255), description TEXT, start_time TIMESTAMP, end_time TIMESTAMP);
CREATE TABLE Tasks (id SERIAL PRIMARY KEY, family_id INT REFERENCES Family(id), title VARCHAR(255), description TEXT, assigned_to INT REFERENCES Users(id), due_date TIMESTAMP, status VARCHAR(50));
CREATE TABLE ShoppingList (id SERIAL PRIMARY KEY, family_id INT REFERENCES Family(id), item_name VARCHAR(255), quantity INT, purchased BOOLEAN);
CREATE TABLE Messages (id SERIAL PRIMARY KEY, family_id INT REFERENCES Family(id), sender_id INT REFERENCES Users(id), content TEXT, timestamp TIMESTAMP);
CREATE TABLE Photos (id SERIAL PRIMARY KEY, family_id INT REFERENCES Family(id), user_id INT REFERENCES Users(id), url TEXT, description TEXT, upload_time TIMESTAMP);