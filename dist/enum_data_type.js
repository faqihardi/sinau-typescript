var Month;
(function (Month) {
    Month[Month["JAN"] = 1] = "JAN";
    Month[Month["FEB"] = 2] = "FEB";
    Month[Month["MAR"] = 3] = "MAR";
    Month[Month["APR"] = 4] = "APR";
    Month[Month["MAY"] = 5] = "MAY";
})(Month || (Month = {}));
console.log(Month.JAN);
var Month2;
(function (Month2) {
    Month2["JAN"] = "January";
    // FEB
})(Month2 || (Month2 = {}));
console.log(Month2);
export {};
