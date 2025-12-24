Hi,

Thanks for taking the time to do this test.

You will need your favourite frontend development environment and a git client. You are required to build a frontend, (preferably using Typescript and React), that consumes data from an API we provide and displays it in a couple of different ways as outlined below. Please also provide instructions on how to run it. Running the UI development mode is fine, we don't necessarily need a production build.

There are 2 parts and the suggested times are only estimates, but if you struggle to finish in time, you should write some comments about what’s left to do and/or how you might improve things. You should attempt all questions.

For question 1 we've provided a list of potential additional features, but these should only be attempted after you have completed part 2, and again only if you feel you have time. The test is deliberately open-ended, there is not an expectation that all these additional features would be completed in the given time. Also please focus first on the functionality before spending time making it pretty.

We're allowing 2 days to complete the test, but ideally we would ask you to allocate around 2-3 hours. The extra time is in case you encounter technical difficulties with the setup that we need to help out with, particularly if you're doing the test outside of normal office hours where it may take longer to respond.

Please think of this as a real world scenario, where the 2-3 hr time constraint is absolute and the results are needed by the business. As such, you will need to manage your time such that you will get a result out to the business.

Please explain in comments anything left incomplete or that you did not have time to implement.

You can use commonly available open source libraries/npm packages if you want. The main focus is on the frontend, please do not modify the backend code unless you feel you absolutely need to (and provide comments as to why you are doing so).

Tests are not required for these exercises, but if you find it helpful feel free to add some.

Once you are done, you should push your result back to github. If you have any issues, you can also send your zipped result to Tech-Test 'at' lmrpartners.com

We will be able to provide technical assistance if you are unable to get the initial code working for any reason.

---

## Environment

This has been tested on Windows 10 with Node v14.18.0 and npm 6.14.15, as well as with the LTS releases of node (18+) and npm (8+).
If you need to change any package versions or config to work on your environment, please let us know.

## Setup

The basic setup is a web frontend talking to a backend API which you will run locally in node. The API is already written, you just need to run it. 

### Backend API
We have provided a simple JSON API that runs by default on port 8000. You are not expected to modify this but you will need to be able to run it. 

To run the API, in your preferred terminal navigate to the root of the `server/` directory and run
`npm install`
and then
`npm start`

You should see output similar to the following:

```
$ npm start

> lmr-interview-server@1.0.0 start <path to your folder>
> nodemon server.ts

[nodemon] 2.0.7
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: ts,json
[nodemon] starting `ts-node server.ts`
⚡⚡️[server]: Server is running at https://localhost:8000
```

Then ensure you can hit the endpoints below by navigating to them in your browser

The following endpoints are available: 

* `/trades` returns a list of trades done on a single day, with an optional filter by ticker. The filter is applied by passing a query parameter 'ticker', for example:
    * List all trades: http://localhost:8000/trades
    * List all trades where the ticker contains the string 'ba' - note this is not case-sensitive: http://localhost:8000/trades?ticker=ba
    * **NOTE**: this endpoint applies a random delay to the response to simulate non-uniform response times

* `/portfolios` returns a list of Portfolios - there are no parameters
    * List all portfolios: http://localhost:8000/portfolios

### Frontend

We have provided an application scaffolded by create-react-app with typescript enabled to get you started. 
The only change to the base create-react-app is to add the proxy setting to hit our API on port 8000 
(as per https://create-react-app.dev/docs/proxying-api-requests-in-development/), and adding a simple test page which 
proves out the API connection. It is recommended you use this for your frontend code but if you prefer you can delete 
it all and structure/scaffold the project however you wish - but please ensure you provide complete instructions on how 
to run it.

To run the create-react-app frontend, in a new terminal window, navigate to the `client` folder and run `npm install` 
and then `npm start`. The system should open your default browser at http://localhost:3000/ , and once ready you should 
see our sample page which indicates that it could successfully reach the API by listing how many trades and portfolios 
were received. As you may know, create-react-app will monitor the filesystem for changes and refresh the browser when 
you make a change.

**The application should be available on** http://localhost:3000/ 

Once you can see the trade and portfolio counts then the API server and frontend are up and running and you are ready to start the exercises.

**IF YOU ARE UNABLE TO SUCCESSFULLY RUN THE API OR FRONTED PLEASE LET US KNOW ASAP SO WE CAN ASSIST!**
    
## Exercise 1: Trade Search

The traders want a way to easily find trades by ticker - but they don't want to have to click a 'Search' button or even press enter.

We need some kind of text field for them to enter their search term and have the results update as they type. 
The results should appear in a separate table/grid to the text input. For each trade just show all its properties. 

**For the purpose of this exercise assume the set of trades is dynamically updated, so the search needs to hit the server each time, rather than caching the entire list client-side.**

Note that the type definitions for the trade and portfolio objects returned from the API are in the file `src/models/LmrTestModels.ts` 

Potential additional features:
- Highlight Buys and Sells differently (Buys have +ve quantity, Sells are -ve)
- Enable sorting by any of attributes
- Show the portfolio name rather than the ID
- For each set of trades received, highlight the largest and smallest trade notionals
- Optionally show the results as positions rather than trades, where a position is the aggregate quantity of all the trades on a given ticker, and a weighted average price 


## Exercise 2: Portfolio Report

The traders want to see a visualisation of the total notional value of all the trades split out by portfolio.

A trade's notional value is calculated simply as `quantity * price`, so a trade of quantity 50 at price $10 = $500 notional 

To get the total notional value of a portfolio, we need to sum up the notional values of all the trades (buys and sells) in that portfolio.

Using the same `trades` endpoint to get the trade list, and the `portfolios` endpoint to get the portfolios, can you create visualisation for this data?

One option could be a pie chart with each portfolio being a segment, this would indicate the relative size of each portfolio. An alternative would be a bar chart with each portfolio represented by a bar.










## License

At CodeScreen, we strongly value the integrity and privacy of our assessments. As a result, this repository is under exclusive copyright, which means you **do not** have permission to share your solution to this test publicly (i.e., inside a public GitHub/GitLab repo, on Reddit, etc.). <br>

## Submitting your solution

Please push your changes to the `main branch` of this repository. You can push one or more commits. <br>

Once you are finished with the task, please click the `Submit Solution` link on <a href="https://app.codescreen.com/candidate/c4e91d17-b7e4-4058-b052-1417811a4b02" target="_blank">this screen</a>.