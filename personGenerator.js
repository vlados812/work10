const personGenerator = {
    surnameJson: `{  
        "count": 15,
        "list": {
            "id_1": "Иванов",
            "id_2": "Смирнов",
            "id_3": "Кузнецов",
            "id_4": "Васильев",
            "id_5": "Петров",
            "id_6": "Михайлов",
            "id_7": "Новиков",
            "id_8": "Федоров",
            "id_9": "Кравцов",
            "id_10": "Николаев",
            "id_11": "Семёнов",
            "id_12": "Славин",
            "id_13": "Степанов",
            "id_14": "Павлов",
            "id_15": "Александров",
            "id_16": "Морозов"
        }
    }`,
    firstNameMaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Александр",
            "id_2": "Максим",
            "id_3": "Иван",
            "id_4": "Артем",
            "id_5": "Дмитрий",
            "id_6": "Никита",
            "id_7": "Михаил",
            "id_8": "Даниил",
            "id_9": "Егор",
            "id_10": "Андрей"
        }
    }`,

     secondNameMaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Алексеевич",
            "id_2": "Иванович",
            "id_3": "Олегович",
            "id_4": "Александрович",
            "id_5": "Дмитриевич",
            "id_6": "Никитич",
            "id_7": "Миронович",
            "id_8": "Даниилович",
            "id_9": "Владиславович",
            "id_10": "Андреевич"
        }
    }`,

   jobMaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Шахтер",
            "id_2": "Военный",
            "id_3": "Хирург",
            "id_4": "Кладовщик",
            "id_5": "Таксист",
            "id_6": "Певец",
            "id_7": "Педиатр",
            "id_8": "Милиционер",
            "id_9": "Ученый",
            "id_10": "Учитель"
        }
    }`,
    
    firstNameFemaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Александра",
            "id_2": "Мария",
            "id_3": "Инна",
            "id_4": "Арина",
            "id_5": "Диана",
            "id_6": "Нина",
            "id_7": "Марья",
            "id_8": "Виктория",
            "id_9": "Евгения",
            "id_10": "Алина"
        }
    }`,

      secondNameFemaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Александровна",
            "id_2": "Максимовна",
            "id_3": "Ивановна",
            "id_4": "Артемовна",
            "id_5": "Дмитриевна",
            "id_6": "Никитична",
            "id_7": "Михаиловна",
            "id_8": "Данииловна",
            "id_9": "Владиславовна",
            "id_10": "Андреевна"
        }
    }`,


   jobFemaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Парикмахер",
            "id_2": "Дизайнер",
            "id_3": "Бухгалтер",
            "id_4": "Кладовщик",
            "id_5": "Фотограф",
            "id_6": "Певица",
            "id_7": "Медсестра",
            "id_8": "Продавец",
            "id_9": "Консультант",
            "id_10": "Учитель"
        }
    }`,

    dayJson: `{
        "count": 12,
        "list": {     
            "id_1": "Января",
            "id_2": "Февраля",
            "id_3": "Марта",
            "id_4": "Апреля",
            "id_5": "Мая",
            "id_6": "Июня",
            "id_7": "Июля",
            "id_8": "Августа",
            "id_9": "Сентрября",
            "id_10": "Октября",
            "id_11": "Ноября",
            "id_12": "Декабря"
        }
    }`,

    GENDER_MALE : 'Мужчина',
    GENDER_FEMALE : 'Женщина',

    randomIntNumber: (max = 1, min = 0) => Math.floor(Math.random() * (max - min + 1) + min),

    randomValue: function (json) {
        const obj = JSON.parse(json);
        const prop = `id_${this.randomIntNumber(obj.count, 1)}`;  // this = personGenerator
        return obj.list[prop];
    },

    randomFirstName: function() {
if (phraseRandom > 0 ){
        return this.randomValue(this.firstNameMaleJson);
 } else {
            return this.randomValue(this.firstNameFemaleJson);
 }
    },

    randomSecondName: function() {
    if (phraseRandom > 0 ){
        return this.randomValue(this.secondNameMaleJson);
 } else {
            return this.randomValue(this.secondNameFemaleJson);
 }
    },



    randomSurname: function() {

 if (phraseRandom > 0 ){
        return this.randomValue(this.surnameJson);
    } else {
         return this.randomValue(this.surnameJson)+'a';
     }

    },
  
      
  
    randomDay: function(){
      if( this.person.month == 'Января'  ) {
       return Math.floor(Math.random() * 31) + 1;
      }else if( this.person.month == 'Марта'  ) {
       return Math.floor(Math.random() * 31) + 1;
       }else if( this.person.month == 'Мая'  ) {
       return Math.floor(Math.random() * 31) + 1;
       }else if( this.person.month == 'Июля'  ) {
       return Math.floor(Math.random() * 31) + 1;
       }else if( this.person.month == 'Декабря'  ) {
       return Math.floor(Math.random() * 31) + 1;
       }else if( this.person.month == 'Августа'  ) {
       return Math.floor(Math.random() * 31) + 1;
       }else if( this.person.month == 'Октября'  ) {
       return Math.floor(Math.random() * 31) + 1;
    } else if ( this.person.month == 'Февраля')  { 
      return Math.floor(Math.random() * 28) + 1;
    } else{
        return Math.floor(Math.random() * 30) + 1;
    }

    },

    randomMonth: function(){
    return    this.randomValue(this.dayJson) ;
    
   },   
   randomYear: function(){
     return Math.floor(Math.random() * 28 ) + 1976;
   },
    


   randomJob: function(){
    if (phraseRandom > 0 ){
        return this.randomValue(this.jobMaleJson);
    } else {
         return this.randomValue(this.jobFemaleJson);
     }
   },
       
    randomGender: function(){
        
       return phraseRandom = Math.round( Math.random()),
     randomNumber = (phraseRandom === 1)?
       this.GENDER_MALE:
       this.GENDER_FEMALE ;
        
   },

 


    getPerson: function () {
        this.person = {};
        this.person.gender = this.randomGender();
        this.person.firstName = this.randomFirstName();
        this.person.secondName = this.randomSecondName();
        this.person.surname = this.randomSurname();
        this.person.month = this.randomMonth();
        this.person.day = this.randomDay();
        this.person.year = this.randomYear();
        this.person.job = this.randomJob();
        
        return this.person;
    }
};
