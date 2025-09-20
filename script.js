document.addEventListener("DOMContentLoaded", function () {
    var BackgroundColor;
    (function (BackgroundColor) {
        BackgroundColor["White"] = "white";
        BackgroundColor["Blue"] = "blue";
        BackgroundColor["Green"] = "green";
    })(BackgroundColor || (BackgroundColor = {}));
    var greetBtn = document.getElementById("greetBtn");
    var colorSelect = document.getElementById("colorSelect");
    var nameInput = document.getElementById("nameInput");
    var ageInput = document.getElementById("ageInput");
    var hobbyInput = document.getElementById("hobbyInput");
    var expInput = document.getElementById("expInput");
    var result = document.getElementById("result");
    greetBtn.addEventListener("click", function () {
        var color = colorSelect.value;
        document.body.style.backgroundColor = color;
        var name = nameInput.value.trim();
        var age = Number(ageInput.value.trim());
        var hobby = hobbyInput.value.trim();
        var experience = Number(expInput.value.trim());
        if (!name || !hobby || isNaN(age) || isNaN(experience)) {
            result.textContent = "Будь ласка, заповніть всі поля правильно!";
            return;
        }
        var hobbyMessage;
        if (experience > 5) {
            hobbyMessage = "\u0412\u0430\u0443, \u0442\u0438 \u0441\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0435\u043A\u0441\u043F\u0435\u0440\u0442 \u0443 ".concat(hobby, "!");
        }
        else if (experience >= 1) {
            hobbyMessage = "\u0427\u0443\u0434\u043E\u0432\u043E, \u0442\u0438 \u0432\u0436\u0435 \u043C\u0430\u0454\u0448 \u0434\u043E\u0441\u0432\u0456\u0434 \u0443 ".concat(hobby, ".");
        }
        else {
            hobbyMessage = "\u0412\u0441\u0435 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443! \u041F\u043E\u0447\u0438\u043D\u0430\u0442\u0438 \u043D\u043E\u0432\u0435 \u0445\u043E\u0431\u0456 \u2014 \u0446\u0435 \u0446\u0456\u043A\u0430\u0432\u043E.";
        }
        result.textContent = "\u041F\u0440\u0438\u0432\u0456\u0442, ".concat(name, "! \u0422\u043E\u0431\u0456 ").concat(age, " \u0440\u043E\u043A\u0456\u0432. \u0422\u0432\u043E\u0454 \u0445\u043E\u0431\u0456 \u2014 ").concat(hobby, ". ").concat(hobbyMessage);
    });
});
