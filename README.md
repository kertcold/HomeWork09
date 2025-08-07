HomeWork09

| Method | Description                         | Expected Status Code | Test Data                                  |
|--------|-------------------------------------|----------------------|--------------------------------------------|
| PUT    | adding order with correct data      | 200 - OK             | api_key and response body filled correctly | 
| PUT    | adding order with incorrect data    | 400 - Bad Request    | status changed OPEN > CLOSED               | 
| PUT    | adding order with missing api_key   | 400 - Bad Request    | api_key changed to 0                       | 
| DELETE | deleting order with correct data    | 204 - No Content     | query filled with correct data             |
| DELETE | deleting order with incorrect data  | 400 - Bad Request    | query filled with incorrect data (abc)     | 
| GET    | querying order with valid ID        | 200 - OK             | order ID set to 1                          | 
| GET    | querying order with invalid ID      | 400 - Bad Request    | order ID set to 77                         |
| GET    | querying order with non-existent ID | 400 - Bad Request    | order ID set to abc                        |