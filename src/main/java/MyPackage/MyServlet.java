package MyPackage;

import java.util.*;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.*;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

/**
 * Servlet implementation class MyServlet
 */
@WebServlet("/MyServlet")
public class MyServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public MyServlet() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		response.getWriter().append("Served at: ").append(request.getContextPath());
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		String inputData =request.getParameter("userInput");
		System.out.println(inputData);
		
		//API Setup 
		String apiKey ="43fb175b025b3e4cd64a5be59b0196be";
		
		//get the city from the form input 
		String city = request.getParameter("city");
		
		String encodedCity = URLEncoder.encode(city, StandardCharsets.UTF_8);
		
		//create the URL for the OpenWeatherMapAPI request
		 String apiUrl = "https://api.openweathermap.org/data/2.5/weather?q="+encodedCity+"&appid="+apiKey;
		 
		 //API integration 
		 URL url = new URL(apiUrl);
		
		 HttpURLConnection connection = (HttpURLConnection) url.openConnection();
         connection.setRequestMethod("GET");

         //Reading the data from the network 
         InputStream inputStream = connection.getInputStream();
         InputStreamReader reader = new InputStreamReader(inputStream);
        //

         
         //want to store in string 
         StringBuilder responseContent = new StringBuilder();

		 //input scanner object 
         Scanner scanner = new Scanner(reader);
         
         while (scanner.hasNext()) {
             responseContent.append(scanner.nextLine());
         }
         scanner.close();
         //System.out.println(responseContent);
         
         //typecasting = parsing the data into JSON
         Gson gson = new Gson();
         JsonObject jsonObject = gson.fromJson(responseContent.toString(), JsonObject.class);
         System.out.println(jsonObject);
         
       //Date & Time
         long dateTimestamp = jsonObject.get("dt").getAsLong() * 1000;
         String date = new Date(dateTimestamp).toString();
         
         //Temperature
         double temperatureKelvin = jsonObject.getAsJsonObject("main").get("temp").getAsDouble();
         int temperatureCelsius = (int) (temperatureKelvin - 273.15);
        
         //Humidity
         int humidity = jsonObject.getAsJsonObject("main").get("humidity").getAsInt();
         
         //Wind Speed
         double windSpeed = jsonObject.getAsJsonObject("wind").get("speed").getAsDouble();
         
         //Weather Condition
         String weatherCondition = jsonObject.getAsJsonArray("weather").get(0).getAsJsonObject().get("main").getAsString();
         
         
         // Set the data as request attributes (for sending to the jsp page)
         //request.setAttribute("date", date);
         request.setAttribute("city", city);
         request.setAttribute("temperature", temperatureCelsius);
         request.setAttribute("weatherCondition", weatherCondition); 
         request.setAttribute("humidity", humidity);    
         request.setAttribute("windSpeed", windSpeed);
         request.setAttribute("weatherData", responseContent.toString());
         
         connection.disconnect();
         
         long timezone = jsonObject.get("timezone").getAsLong();
         request.setAttribute("timezone", timezone);
    

    // Forward the request to the weather.jsp page for rendering
    //request.getRequestDispatcher("index.jsp").forward(request, response);
         request.getRequestDispatcher("index.jsp").forward(request, response);    
         
         
         
	
	}
}


