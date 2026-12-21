DEVELOPER MANUAL

Installation:
To run the web app locally node.js and npm needs to be installed beforehand. You need to clone the project repository, open the project folder in a terminal, and then install the dependencies

npm install

What dependencies my project uses:
- Express: Runs the backend and can process the API requests
- Supabase: Connects the app to database
- dotenv: essentially loads the variables from the .env file
- Body-parser: Reads JSON data sent to server

In my project web app I also use chart.js to display Pokemon base stats as well as add some animations. 
I use Leaflet to display an interactive map.

Environment Variables:
Create a .env file in the main project folder and add your Supabase project information:

SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_publishable_key

PLEASE DO NOT upload the .env file to GitHub because it contains project configuration information. 


Running the server:
- Open the terminal in the project folder
- Then run (npm start)
- Open (http://localhost:3000) in your browser.

API Endpoints:
GET /api/pokemon/:name

Retrieves Pokemon information from the PokeAPI using a Pokemon name or PokeDex number.

GET /api/favorites

Retrieves saved Pokemon favorites from the Supabase database.

POST /api/favorites

Saves a Pokemon to the Supabase favorites table. The request includes the Pokemon ID, name, and trhe image URL.



Testing:
The application was tested by me by:
- Searching for Pokemon using name and numbers
- Checking information about Pokemon lines up correctly
- Checking Chart.js displays correctly when brought up Pokemon information
- Saving Pokemon to Supabase and refreshing the page to make sure Pokemon is still favorited 

Future Improvements:
- Add more Pokemon habitats
- Improve the design
- Add more information about each Pokemon and where they can be found in what games.