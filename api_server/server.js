var express = require('express');
var app = express();
app.disable('x-powered-by');
var data_exporter = require('json2csv').Parser;
const excelJS = require("exceljs");
var md5 = require('md5');
var cryptoJS = require('crypto-js');
var Decript_SECRET_KEY=""
var ctotal;

//handles uncaught exceptions and logs them to the terminal.
// process.on('uncaughtException', function (err) {
//   console.log(err);
// });

var cors = require('cors');
var corsOptions = {
  origin: ['http://localhost:5001'],
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}


var bodyParser = require('body-parser');
var mysql = require('mysql');
const conn = require("./services/db");


app.use(bodyParser.json());
app.use(function (req, res, next) {
	const allowedOrigins = ['http://localhost:5001'];
  	const origin = req.headers.origin;
	  if (allowedOrigins.includes(origin)) {
	       res.setHeader('Access-Control-Allow-Origin', '*');
	  }
	  // res.setHeader('X-Frame-Options', 'sameorigin');
	  // res.setHeader("Content-Security-Policy", "frame-ancestors 'self';");
		// res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
	  // res.setHeader(
	  //   'Content-Security-Policy-Report-Only',
	  //   "default-src 'self'; font-src 'self'; img-src 'self'; script-src 'self'; style-src 'self'; frame-src 'self'"
	  // );
  //res.header('Access-Control-Allow-Origin', 'http://127.0.0.1:8020');
	  //res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
	  // res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
	  //res.set('X-Content-Type-Options', 'nosniff');
	  // res.set('Cache-Control', 'no-store');

	  //res.header('Access-Control-Allow-Credentials', true);
	
	
	
	// res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3001');
	
    // Request methods you wish to allow
    res.header('Access-Control-Allow-Methods', 'GET, POST, DELETE');

    // Request headers you wish to allow
    // res.header('Access-Control-Allow-Headers', 'X-Requested-With,content-type');

    // Set to true if you need the website to include cookies in the requests sent
    // to the API (e.g. in case you use sessions)
    // res.header('Access-Control-Allow-Credentials', true);

    // Pass to next layer of middleware
    next();
});
// default route
// app.get('/', function (req, res) {
// return res.send({ error: true, message: 'hello' })
// });
// connection configurations
// console.log(conn);

// Download CSV
app.get('/activityexport/:division', cors(corsOptions), function(request, response){
	let divisions = JSON.parse(request.params.division);
	// console.log(divisions)
	// division IN (?)
    conn.query('SELECT username, division, name, schedule_date, progress, revised_date, count, Kpi_data FROM activity where division IN (?) order by schedule_date desc',[divisions], function(error, data){
		// conn.query('SELECT * FROM activity order by schedule_date desc', function(error, data){

        var mysql_data = data;
		// console.log(data);
        //convert JSON to CSV Data

        var file_header = ['Username', 'Division', 'Activity Name', 'Schedule Date', "Progress", "Revised Date", "Revised Count", "KPI Value", "KPI Name"];
		
		const workbook = new excelJS.Workbook();  // Create a new workbook
  		const worksheet = workbook.addWorksheet("ActivityList");
		  const path = "./files";  // Path to download excel
		  // Column for data in excel. key must match data key
		  worksheet.columns = [
			{ header: "Username", key: "username", width: 10 }, 
			{ header: "Division", key: "division", width: 10 },
			{ header: "Activity Name", key: "name", width: 10 },
			{ header: "Schedule Date", key: "schedule_date", width: 10 },
			{ header: "Progress", key: "progress", width: 10 },
			{ header: "Revised Date", key: "revised_date", width: 10 },
			{ header: "Date Revisions", key: "count", width: 10 },
			{ header: "KPI Value", key: "Kpi_data", width: 10 },
			{ header: "KPI Name", key: "Kpi_name", width: 10 },
		];

		// Looping through User data
		let counter = 1;
		mysql_data.forEach((user) => {
			user.s_no = counter;
			// console.log(user);
			user.division = user.division.replace(/_/g, ' ').toUpperCase();
			worksheet.addRow(user); // Add data in worksheet
			counter++;
		});
		worksheet.getRow(1).eachCell((cell) => {
			cell.font = { bold: true };
		  });

		  response.setHeader(
			"Content-Type",
			"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
		  );
		  response.setHeader(
			"Content-Disposition",
			"attachment; filename=" + "activityreport.xlsx"
		  );
		  
		  return workbook.xlsx.write(response).then(function () {
			response.status(200).end();
		  });
        // var json_data = new data_exporter({file_header});

        // var csv_data = json_data.parse(mysql_data);
		

        // response.setHeader("Content-Type", "text/vnd.openxmlformats-officedocument.spreadsheetml.sheet");

        // response.setHeader("Content-Disposition", "attachment; filename=activity_data.xlsx");

        // response.status(200).end(csv_data);

    });

});

// User Login API
app.post('/login', function (req, res) {
	const decrypted = cryptoJS.AES.decrypt(req.body.token, Decript_SECRET_KEY).toString(cryptoJS.enc.Utf8);
	const parseData = JSON.parse(decrypted);
	let username = parseData.username;
	let password = md5(parseData.password);
	let newhash = parseData.hash;
	let startTime = new Date();
	startTime.setSeconds(startTime.getSeconds() + 2);
	startTime =startTime.getTime();
  // console.log(startTime)
	if (!username || !password) {
		return res.status(400).send({ error:true, message: 'Invalid Login Credentials' });
	}
	// if(startTime < newhash){
	// 	return res.send({ error:true, message: 'Invalid Login Method',  });
	// }
	conn.query("SELECT * FROM user where username = ? and userpass=? and status = ?", [username, password, 'enable'], function (error, results, fields) {
		if (error) throw error;
		if(results.length > 0){
			var string=JSON.stringify(results);
	        var json =  JSON.parse(string);
	        if(json[0].userpass !== password){
				const userJson = { error: true, message: 'Incorrect Password'  }
				const tokenVal = cryptoJS.AES.encrypt(JSON.stringify(userJson), Decript_SECRET_KEY).toString();
				return res.send(tokenVal);	
			}
			delete json[0]['userpass'];
			const userJson = { error: false, data: json[0], message: '', cText: parseData.captchaTxt}
			const tokenVal = cryptoJS.AES.encrypt(JSON.stringify(userJson), Decript_SECRET_KEY).toString();
			return res.send(tokenVal);	
		}else{
			const userJson = { error: true, message: 'Invalid Login Credentials'  }
			const tokenVal = cryptoJS.AES.encrypt(JSON.stringify(userJson), Decript_SECRET_KEY).toString();
			return res.send(tokenVal);	
		}
		
	});
});
// app.get('/token', cors(corsOptions), function (req, res) {
// 	var randomNr1 = 0; 
// 	var randomNr2 = 0;
// 	var totalNr = 0;
// 	randomNr1 = Math.floor(Math.random()*10);
// 	randomNr2 = Math.floor(Math.random()*10);
// 	ctotal = randomNr1 + randomNr2;
// 	var texti = "What is "+randomNr1+" + "+randomNr2;
// 	const captchatoken = {ctext: texti, total:ctotal}
// 	const tokenVal = cryptoJS.AES.encrypt(JSON.stringify(captchatoken), Decript_SECRET_KEY).toString();
// 	return res.send(tokenVal)
// });
// Retrieve all users 
app.get('/users', cors(corsOptions), function (req, res) {
	conn.query('SELECT * FROM user order by username ASC', function (error, results, fields) {
		if (error) throw error;
		return res.send({ error: false, data: results, message: 'users list.' });
	});
});

// // Retrieve user with id 
app.get('/users/:id', cors(corsOptions), function (req, res) {
	let user_id = req.params.id;
	if (!user_id) {
		return res.status(400).send({ error: true, message: 'Please provide user_id' });
	}
	conn.query('SELECT * FROM user where id=? order by id desc limit 1', user_id, function (error, results, fields) {
		// if (error) throw error;
		if (error) {
			// console.log(err.sqlMessage)
			return res.send({ error: true, data: null, message: error.sqlMessage });
			// throw err
		};
		return res.send({ error: false, data: results[0], message: 'users list.' });
	});
});

//////////////////////////////////////////////////////////////////////   Chart API CRUD  START/////////////////////////////////////////////////////////////////////////////////////////////////////

app.get('/landingchart', cors(corsOptions), function (req, res) {
	conn.query('SELECT * FROM landingchart order by id ASC', function (error, results, fields) {
		if (error) throw error;
		return res.send({ error: false, data: results, message: 'chart list.' });
	});
});
app.get('/landingchart/:id', cors(corsOptions), function (req, res) {
	let chart_id = req.params.id;
	if (!chart_id) {
		return res.status(400).send({ error: true, message: 'Please provide chart_id' });
	}
	conn.query('SELECT * FROM landingchart where id=? order by id desc limit 1', chart_id, function (error, results, fields) {
		// if (error) throw error;
		if (error) {
			return res.send({ error: true, data: null, message: error.sqlMessage });
			// throw err
		};
		return res.send({ error: false, data: results[0], message: 'chart Unique list.' });
	});
});
app.post('/landingchart', cors(corsOptions), function (req, res) {
	let chartData = req.body.chartD;
	let mode = req.body.mode;
	let chart_id = chartData.id;
	if (!chartData) {
		return res.status(400).send({ error:true, message: 'Please provide chart' });
	}
	if(mode == 'update'){
		if (!chart_id) {
			return res.status(400).send({ error: user, message: 'Please provide chart_id' });
		}else{
			conn.query("SELECT * FROM landingchart where id = ?", [chartData.id], function (error, results, fields) {
				if (error) {
					console.log(err.sqlMessage)
					return res.send({ error: true, data: null, message: error.sqlMessage });
					// throw err
				};
				if(results[0]){
					conn.query("UPDATE landingchart SET title = ?, src=?, width=?, height=?  WHERE id = ?", [chartData.title, chartData.src, chartData.width, chartData.height, chart_id], function (error, results, fields) {
						if (error) throw error;
						return res.send({ error: false, data: results, message: 'Chart has been updated successfully.' });
					});
				}
			
			})	
		}
	}
	else if(mode == 'delete'){
		conn.query("DELETE FROM landingchart WHERE id = ?", [chart_id], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Chart has been deleted successfully.' });
		});
	}
	else{
			var sql = "INSERT INTO landingchart (id, title, src, width, height) VALUES (null, '"+chartData.title+"', '"+chartData.src+"', '"+chartData.width+"', '"+chartData.height+"')";
			conn.query(sql, function (err, result) {
				if (err) {
					return res.send({ error: true, data: null, message: "chart already exists" });
					// throw err
				};
				return res.send({ error: false, data: result, message: 'New chart has been created successfully.' });
			});
		
		
			
	}
	
});

/////////////////////////////////////////////////////////////////////    Chart API CRUD  END ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////////////////   UPDATE LANDING KPI CRUD START ///////////////////////////////////////////////////////////////////////////////////////////////////////////
app.get('/landingkpi', cors(corsOptions), function (req, res) {
	conn.query('SELECT * FROM landingkpi order by id ASC', function (error, results, fields) {
		if (error) throw error;
		return res.send({ error: false, data: results, message: 'kpi list.' });
	});
});
app.get('/landingkpi/:id', cors(corsOptions), function (req, res) {
	let kpi_id = req.params.id;
	if (!kpi_id) {
		return res.status(400).send({ error: true, message: 'Please provide KPIid' });
	}
	conn.query('SELECT * FROM landingkpi where id=? order by id desc limit 1', kpi_id, function (error, results, fields) {
		if (error) {
			return res.send({ error: true, data: null, message: error.sqlMessage });
			// throw err
		};
		return res.send({ error: false, data: results[0], message: 'kpi list.' });
	});
});
app.post('/landingkpi', cors(corsOptions), function (req, res) {
	let kpiData = req.body.kpiD;
	let mode = req.body.mode;
	let kpi_id = kpiData.id;

	if (!kpiData) {
		return res.status(400).send({ error:true, message: 'Please provide kpi' });
	}
	if(mode == 'update'){
		if (!kpi_id) {
			return res.status(400).send({ error: user, message: 'Please provide KPIid' });
		}else{
			conn.query("SELECT * FROM landingkpi where id = ?", [kpiData.id], function (error, results, fields) {
				if (error) {
					console.log(err.sqlMessage)
					return res.send({ error: true, data: null, message: error.sqlMessage });
					// throw err
				};
				if(results[0]){
					conn.query("UPDATE landingkpi SET kpiname = ?, kpivalue=?, releasedate=?  WHERE id = ?", [kpiData.kpiname, kpiData.kpivalue, kpiData.releasedate, kpi_id], function (error, results, fields) {
						if (error) throw error;
						return res.send({ error: false, data: results, message: 'KPI has been updated successfully.' });
					});
				}
		
			})	
		}
	}
	else if(mode == 'delete'){
		conn.query("DELETE FROM landingkpi WHERE id = ?", [kpi_id], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'KPI has been deleted successfully.' });
		});
	}
	else{
			var sql = "INSERT INTO landingkpi (id, kpiname, kpivalue, releasedate) VALUES (null, '"+kpiData.kpiname+"', '"+kpiData.kpivalue+"', '"+kpiData.releasedate+"')";
			conn.query(sql, function (err, result) {
				if (err) {
					return res.send({ error: true, data: null, message: err.message });
					// throw err
				};
				return res.send({ error: false, data: result, message: 'New KPI has been created successfully.' });
			});
		
		
			
	}
	
});

////////////////////////////////////////////////////////////////////   UPDATE LANDING KPI CRUD END /////////////////////////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////// CHANGE PASSWORD  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

app.post('/newpassword', cors(corsOptions), function (req, res) {
	// console.log(req.body.user);
	let user = req.body.user;
	let user_id = user.user_id;
	// console.log(mode);
	if (!user) {
		return res.status(400).send({ error:true, message: 'Please provide user' });
	}
	conn.query("UPDATE user SET userpass =? WHERE id = ?", [md5(user.userpass), user_id], function (error, results, fields) {
		if (error) throw error;
		return res.send({ error: false, data: results, message: 'Password updated successfully.' });
	});
	
});


// // Add a new user  
app.post('/user', cors(corsOptions), function (req, res) {
	// console.log(req.body.user);
	let user = req.body.user;
	let mode = req.body.mode;
	let user_id = user.user_id;
	let loginUpdate = user.logIn;
	if (!user) {
		return res.status(400).send({ error:true, message: 'Please provide user' });
	}
	if(mode == 'update'){
		if (!user_id) {
			return res.status(400).send({ error: user, message: 'Please provide user and user_id' });
		}
		if(loginUpdate == true){
			conn.query("UPDATE user SET last_login =? WHERE id = ?", [new Date(), user_id], function (error, results, fields) {
				if (error) throw error;
				return res.send({ error: false, data: results, message: 'Login logs updated successfully successfully.' });
			});
		}else{
			conn.query("SELECT * FROM user where (username = ? or divisions=?) and status = ?", [user.username, user.divisions, 'enable'], function (error, results, fields) {
				if (error) {
					console.log(err.sqlMessage)
					return res.send({ error: true, data: null, message: error.sqlMessage });
					// throw err
				};
				if(results[0]){
					conn.query("UPDATE user SET username = ?, access_level=?, divisions=?, status=?, Name=?, Designation=?, userpass=? WHERE id = ?", [user.username, user.access_level, user.divisions, user.status, user.name, user.designation, user.userpass, user_id], function (error, results, fields) {
						if (error) throw error;
						return res.send({ error: false, data: results, message: 'User has been updated successfully.' });
					});
				}else{
					if(results[0].username === user.username){
						return res.send({ error: true, data: results[0], message: 'User Already exist with same username'});
					}else{
						return res.send({ error: true, data: results[0], message: 'User Already exist with same division'});
					}
				}
			})	
		}
	}else{
		if(user.access_level === 'edit'){
			conn.query("SELECT * FROM user where (username = ? or divisions=?) and status = ?", [user.username, user.divisions, 'enable'], function (error, results, fields) {
				if (error) {
					// console.log(err.sqlMessage)
					return res.send({ error: true, data: null, message: error.sqlMessage });
					// throw err
				};
				if(results[0] === undefined){
					var sql = "INSERT INTO user (id, username, userpass, access_level, divisions, status, Name, Designation, date_time, last_login) VALUES (null, '"+user.username+"', '"+md5(user.userpass)+"', '"+user.access_level+"', '"+user.divisions+"', '"+user.status+"', '"+user.name+"', '"+user.designation+"', NOW(), '')";
						// console.log(sql);
						conn.query(sql, function (err, result) {
							if (err) {
								// console.log(err.sqlMessage)
								return res.send({ error: true, data: null, message: "User already exists with same username" });
								// throw err
							};
							return res.send({ error: false, data: result, message: 'New user has been created successfully.' });
						});	
				}else{
					if(results[0].username === user.username){
						return res.send({ error: true, data: results[0], message: 'User Already exist with same username'});
					}else{
						return res.send({ error: true, data: results[0], message: 'User Already exist with same division'});
					}
					
				}
				
	
			});	
		}else{
			var sql = "INSERT INTO user (id, username, userpass, access_level, divisions, status, Name, Designation, date_time, last_login) VALUES (null, '"+user.username+"', '"+md5(user.userpass)+"', '"+user.access_level+"', '"+user.divisions+"', '"+user.status+"', '"+user.name+"', '"+user.designation+"', NOW(), '')";
			// console.log(sql);
			conn.query(sql, function (err, result) {
				if (err) {
					// console.log(err.sqlMessage)
					return res.send({ error: true, data: null, message: "User already exists with same username" });
					// throw err
				};
				return res.send({ error: false, data: result, message: 'New user has been created successfully.' });
			});
		}
		
			
	}
	
});

// Activities API
app.post('/activity', cors(corsOptions), function (req, res) {
	let user = req.body.activity;
	let mode = req.body.mode;
	// console.log(mode);
	let newData = new Date();
  const currentDate = newData.toISOString().split('T')[0];
  //console.log(currentDate)
	if (!user) {
		return res.status(400).send({ error:true, message: 'Please provide user' });
	}
	
	if(mode == 'update'){
		let newCount =0;
		if(user.revised_date !== "" && user.revised_date !== "0000-00-00" && user.isCountIncrese === '0'){
			newCount=1;
		}
		conn.query("UPDATE activity SET name = ?, revised_date=?, progress=?, status=?, mark_kpi=?, kpi_data=?, kpi_name=?, kpi_date=?, count=count+?, update_date=?  WHERE id = ?", [user.name, user.revised_date, user.progress, user.status, user.mark_kpi, user.kpiValue, user.kpiname, user.kpidate, newCount, currentDate, user.activity_id], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Activity has been updated successfully.' });
		});
	}else if(mode == 'delete'){
		conn.query("DELETE FROM activity WHERE id = ?", [user.activity_id], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Activity has been deleted successfully.' });
		});
	}else{
		let newCount =0;
		if(user.revised_date !== "" && user.revised_date !== "0000-00-00" && user.isCountIncrese === '0'){
			newCount=1;
		}
		var sql = "INSERT INTO activity (id, user_id, username, division, name, schedule_date, revised_date, progress, status, mark_kpi, kpi_data, kpi_name, kpi_date, count, update_date, creation_date) VALUES (null, '"+user.user_id+"', '"+user.username+"', '"+user.division+"', '"+user.name+"', '"+user.schedule_date+"', '"+user.revised_date+"', '"+user.progress+"', '"+user.status+"', '"+user.mark_kpi+"', '"+user.kpiValue+"', '"+user.kpiname+"', '"+user.kpidate+"', '"+newCount+"', '"+currentDate+"', '"+currentDate+"')";
		// console.log(sql);
		conn.query(sql, function (err, result) {
			if (err) {
				// console.log(err.sqlMessage)
				return res.send({ error: true, data: null, message: err.sqlMessage });
				// throw err
			};
			return res.send({ error: false, data: result, message: 'New activity has been created successfully.' });
		});	
	}
	
});
app.get('/activity/:id', cors(corsOptions), function (req, res) {
	let user_id = req.params.id;
	if (!user_id) {
		return res.status(400).send({ error: true, message: 'Please provide user_id' });
	}
	conn.query('SELECT * FROM activity where id=? order by id desc limit 1', user_id, function (error, results, fields) {
		// if (error) throw error;
		if (error) {
			// console.log(err.sqlMessage)
			return res.send({ error: true, data: null, message: error.sqlMessage });
			// throw err
		};
		return res.send({ error: false, data: results[0], message: 'Activity list.' });
	});
});
app.get('/kpidata/:id', cors(corsOptions), function (req, res) {
	let kpiId = req.params.id;
	//console.log(kpiId)
	if(kpiId != 'all'){
		conn.query('SELECT * FROM activity where mark_kpi=? and division=? order by schedule_date asc',['on', kpiId], function (error, results, fields) {
			// if (error) throw error;
			if (error) {
				// console.log(err.sqlMessage)
				return res.send({ error: true, data: null, message: error.sqlMessage });
				// throw err
			};
			return res.send({ error: false, data: results, message: 'KPI data list.' });
		});
	}else{
		conn.query('SELECT * FROM activity where mark_kpi=? order by schedule_date asc',['on'], function (error, results, fields) {
			// if (error) throw error;
			if (error) {
				// console.log(err.sqlMessage)
				return res.send({ error: true, data: null, message: error.sqlMessage });
				// throw err
			};
			return res.send({ error: false, data: results, message: 'KPI data list.' });
		});
	}
	
});
app.get('/disablekpidata/:userid', cors(corsOptions), function (req, res) {
	let user_id = req.params.userid;
	// console.log(user_id)
	if (!user_id) {
		return res.status(400).send({ error: true, message: 'Un-authorised action' });
	}
	conn.query("UPDATE activity SET mark_kpi =?, kpi_data=?, kpi_date=? WHERE user_id = ?", ["", 0, "", user_id], function (error, results, fields) {
		// if (error) throw error;
		if (error) {
			// console.log(err.sqlMessage)
			return res.send({ error: true, data: null, message: error.sqlMessage });
			// throw err
		};
		return res.send({ error: false, data: results, message: 'KPI data list.' });
	});
	
});
app.post('/getActivitiesData', cors(corsOptions), function(req, res) {
	if(req.body.filter.length != undefined){
		conn.query('SELECT * FROM activity where division IN (?) order by id ASC', [req.body.filter], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Activity list.' });
		});
	}else{
		conn.query('SELECT * FROM activity where division =? order by id ASC', [req.body.filter], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Activity list.' });
		});
	}
});
app.post('/activitylist', cors(corsOptions), function (req, res) {
	// console.log(req.body)
	let accessLevel = req.body.useraccess;
	let user_id = req.body.id;
	
	if(accessLevel === "all"){
		conn.query('SELECT * FROM activity where status =? order by schedule_date desc', 'enable', function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Activity list.' });
		});
	}
	
	// else if(accessLevel === "view" || accessLevel === "edit"){
	else{
		
		// if(req.body.filter.length != undefined){
		conn.query('SELECT * FROM activity where division IN (?) order by schedule_date desc', [req.body.filter], function (error, results, fields) {
			if (error) throw error;
			return res.send({ error: false, data: results, message: 'Activity list.' });
		});
		// }
		// else{
		// 	conn.query('SELECT * FROM activity where division =? order by schedule_date asc', [req.body.filter], function (error, results, fields) {
		// 		if (error) throw error;
		// 		return res.send({ error: false, data: results, message: 'Activity list.' });
		// 	});
		// }
		
	}
	// else{
	// 	conn.query('SELECT * FROM activity where division =? order by schedule_date asc', [req.body.division], function (error, results, fields) {
	// 		if (error) throw error;
	// 		return res.send({ error: false, data: results, message: 'Activity list.' });
	// 	});
	// }
	
});

// Delete user
// app.delete('/user', function (req, res) {
// let user_id = req.body.user_id;
// if (!user_id) {
// return res.status(400).send({ error: true, message: 'Please provide user_id' });
// }
// conn.query('DELETE FROM users WHERE id = ?', [user_id], function (error, results, fields) {
// if (error) throw error;
// return res.send({ error: false, data: results, message: 'User has been updated successfully.' });
// });
// }); 

// set port
app.listen(5001, function () {
console.log('Node app is running on port 5001');
});
module.exports = app;
