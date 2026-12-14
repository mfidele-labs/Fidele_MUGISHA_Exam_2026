
const express = require("express");
const app = express();
const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({ extended: true }));

// -------------- STATIC FILES ---------------
app.use(express.static("public"));

// ------------------ GET -------------------
app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

app.get("/chart", function (req, res) {
    res.sendFile(__dirname + "/chart.html");
});

// ------------------ POST --------------------------
app.post("/", function (req, res) {
    var weight = parseFloat(req.body.weight);
    var height = parseFloat(req.body.height);

    if (height <= 3) {
        weight = weight;
    } else if (height > 3 && height < 10) {
        height = height / 3.281;
    } else {
        height = height / 100;
    }

    var BMI = (weight / (height * height)).toFixed(2);

    res.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content=""><meta name="author" content="Mark Otto, Jacob Thornton, and Bootstrap contributors"><meta name="generator" content="Hugo 0.108.0"><title>BMI-Calculator</title><link rel="canonical" href="https://getbootstrap.com/docs/5.3/examples/sign-in/"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-aFq/bzH65dt+w6FI2ooMVUpc+21e0SRygnTpmBvdBgSdnuTN7QbdgL+OapgHtvPp" crossorigin="anonymous"><link rel="manifest" href="https://getbootstrap.com/docs/5.3/assets/img/favicons/manifest.json"><link rel="mask-icon" href="https://getbootstrap.com/docs/5.3/assets/img/favicons/safari-pinned-tab.svg" color="#712cf9"><meta name="theme-color" content="#712cf9"><link href="css/style.css" rel="stylesheet"></head><body class="text-center"><main class="form-signin w-100 m-auto"><form action="/" method="post"><div class="alert alert-warning alert-dismissible fade show" role="alert">Your Calculated BMI is<strong> ' + BMI + '</strong><button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div><img class="mb-4" src="https://cdn.iconscout.com/icon/premium/png-512-thumb/bmi-calculator-2751460-2283491.png?f=avif&w=256" alt="" width="auto" height="100"><div class="form-floating"><input type="number" step="any" autocomplete="off" class="form-control top removeScroller" name="weight" id="floatingInput" placeholder="Enter Weight" required><label for="floatingInput">Weight (Kg)</label></div><div class="form-floating"><input type="number" step="any" autocomplete="off" class="form-control bottom removeScroller" name="height" id="floatingInput" placeholder="Enter Height" required><label for="floatingInput">Height (ft/cm/m)</label></div><button class="w-100 btn btn-lg btn-warning" type="submit">Calculate BMI!</button></form><a href="/chart"><button class="w-100 btn btn-outline-success mt-3">BMI Chart</button></a><p class="mt-5 mb-1"><a href="https://bit.ly/jashgro"><button class="btn">&copy;JashGro</button></a></p><p class="mb-2 text-muted small">DevOps Engineering: Fidele MUGISHA</p><a href="https://github.com/BlackHatDevX/BMI-Calculator-Node"><button class="btn btn-sm btn-outline-secondary">Source Code<i class="fa fa-github"></i></button></a></main><script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js" integrity="sha384-w76AqPfDkMBDXo30jS1Sgez6pr3x5MlQ1ZAGdgRgiwxhBTkF7CXvN" crossorigin="anonymous"></script></body></html>');

    res.send();
});

// ----------------- LISTEN ------------------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, function () {
    console.log(`Listening at port ${PORT}`);
});
