
window.onload = function()
{
    const initPerson = personGenerator.getPerson();
    document.getElementById('firstNameOutput').innerText = initPerson.firstName;
    document.getElementById('surnameOutput').innerText = initPerson.surname;
    document.getElementById('genderOutput').innerText = initPerson.gender;
    document.getElementById('monthOutput').innerText = initPerson.month;
    document.getElementById('dayOutput').innerText = initPerson.day;
    document.getElementById('secondNameOutput').innerText = initPerson.secondName;
    document.getElementById('yearOutput').innerText = initPerson.year;
    document.getElementById('jobOutput').innerText = initPerson.job;
};


document.getElementById('del').addEventListener('click', function () {
    document.getElementById('firstNameOutput').innerText = '';
    document.getElementById('surnameOutput').innerText = '';
    document.getElementById('genderOutput').innerText = '';
    document.getElementById('monthOutput').innerText = '';
    document.getElementById('dayOutput').innerText = '';
    document.getElementById('secondNameOutput').innerText = '';
    document.getElementById('yearOutput').innerText = '';
    document.getElementById('jobOutput').innerText = '';
});


document.getElementById('upt').addEventListener('click', function () {
 const initPerson = personGenerator.getPerson();
    document.getElementById('firstNameOutput').innerText = initPerson.firstName;
    document.getElementById('surnameOutput').innerText = initPerson.surname;
    document.getElementById('genderOutput').innerText = initPerson.gender;
    document.getElementById('monthOutput').innerText = initPerson.month;
    document.getElementById('dayOutput').innerText = initPerson.day;
    document.getElementById('secondNameOutput').innerText = initPerson.secondName;
    document.getElementById('yearOutput').innerText = initPerson.year;
    document.getElementById('jobOutput').innerText = initPerson.job;
});