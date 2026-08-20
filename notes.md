Windows Command Prompt (No Postman Needed)  
CRUD OPERATION 
1.curl -X POST http://127.0.0.1:5000/items ^
-H "Content-Type: application/json" ^
-d "{\"name\":\"Book\",\"price\":200}"

2.curl http://127.0.0.1:5000/items

3.curl -X PUT http://127.0.0.1:5000/items/0 ^
-H "Content-Type: application/json" ^
-d "{\"name\":\"Laptop\",\"price\":50000}"

4.curl -X DELETE http://127.0.0.1:5000/items/0