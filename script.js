
     const  fromAmountElement = document.querySelector(".amount")
         const  convertedAmountElement = document.querySelector(".convertedAmount")
         const  fromCurrencyElement = document.querySelector(".fromCurrency")
         const  toCurrencyElement = document.querySelector(".toCurrency")
         const  resultElement = document.querySelector(".result")
         const convertingContainer = document.querySelector(".convertor-container")


      //Array to populate select tages with thses countries

      const countries = [
            {code: "USD",name: "United States Dollar"},
            {code: "INR",name: "Indian Rupee"},
            {code: "USD",name: "United States Dollar"},
        {code: "INR",name: "Indian Rupee"},
        {code: "AED",name: "Arab Emirates Dirham"},
        {code: "AFN",name: "Afghan Afghani"},
        {code: "ALL",name: "Albanian Lek"},
        {code: "AMD",name: "Armenian Dram"},
        {code: "ANG",name: "Netherlands Antillean Guilder"},
        {code: "AOA",name: "Angolan Kwanza"},
        {code: "ARS",name: "Argentine Peso"},
        {code: "AUD",name: "Australian Dollar"},
        {code: "AWG",name: "Aruban Florin"},
        {code: "AZN",name: "Azerbaijani Manat"},
        {code: "BAM",name: "Bosnia-Herzegovina Convertible Mark"},
        {code: "BBD",name: "Barbadian Dollar"},
        {code: "BDT",name: "Bangladeshi Taka"},
        {code: "BGN",name: "Bulgarian Lev"},
        {code: "BHD",name: "Bahraini Dinar"},
        {code: "BIF",name: "Burundian Franc"},
        {code: "BMD",name: "Bermudian Dollar"},
        {code: "BND",name: "Brunei Dollar"},
        {code: "BOB",name: "Bolivian Boliviano"},
        {code: "BRL",name: "Brazilian Real"},
        {code: "BSD",name: "Bahamian Dollar"},
        {code: "BTN",name: "Bhutanese Ngultrum"},
        {code: "BWP",name: "Botswana Pula"},
        {code: "BYN",name: "Belarusian Ruble"},
        {code: "BZD",name: "Belize Dollar"},
        {code: "CAD",name: "Canadian Dollar"},
        {code: "CDF",name: "Congolese Franc"},
        {code: "CHF",name: "Swiss Franc"},
        {code: "CLP",name: "Chilean Peso"},
        {code: "CNY",name: "Chinese Yuan"},
        {code: "COP",name: "Colombian Peso"},
        {code: "CRC",name: "Costa Rican Colón"},
        {code: "CUP",name: "Cuban Peso"},
        {code: "CVE",name: "Cape Verdean Escudo"},
        {code: "CZK",name: "Czech Koruna"},
        {code: "DJF",name: "Djiboutian Franc"},
        {code: "DKK",name: "Danish Krone"},
        {code: "DOP",name: "Dominican Peso"},
        {code: "DZD",name: "Algerian Dinar"},
        {code: "EGP",name: "Egyptian Pound"},
        {code: "ERN",name: "Eritrean Nakfa"},
        {code: "ETB",name: "Ethiopian Birr"},
        {code: "EUR",name: "Euro"},
        {code: "FJD",name: "Fijian Dollar"},
        {code: "FKP",name: "Falkland Islands Pound"},
        {code: "FOK",name: "Faroese Króna"},
        {code: "GBP",name: "British Pound Sterling"},
        {code: "GEL",name: "Georgian Lari"},
        {code: "GGP",name: "Guernsey Pound"},
        {code: "GHS",name: "Ghanaian Cedi"},
        {code: "GIP",name: "Gibraltar Pound"},
        {code: "GMD",name: "Gambian Dalasi"},
        {code: "GNF",name: "Guinean Franc"},
        {code: "GTQ",name: "Guatemalan Quetzal"},
        {code: "GYD",name: "Guyanese Dollar"},

        {code: "HKD",name: "Hong Kong Dollar"},
        {code: "HNL",name: "Honduran Lempira"},
        {code: "HRK",name: "Croatian Kuna"},
        {code: "HTG",name: "Haitian Gourde"},
        {code: "HUF",name: "Hungarian Forint"},

        {code: "IDR",name: "Indonesian Rupiah"},
        {code: "ILS",name: "Israeli New Sheqel"}
          ]



          countries.forEach(country => {
            let option1 = document.createElement('option');
          //   option1.value = country.code;
          //   option1.textContent = `${country.code} (${country.name})`;
          // fromCurrencyElement.appendChild(option1)

          let option2 = document.createElement('option');
          //   option2.value = country.code;
          //   option2.textContent = `${country.code} (${country.name})`;
          // toCurrencyElement.appendChild(option2)

          option1.value =   option2.value  = country.code;
          option1.textContent = option2.textContent = `${country.code} (${country.name})`;

          fromCurrencyElement.appendChild(option1)
          toCurrencyElement.appendChild(option2)

          //setting default value of select tag

          fromCurrencyElement.value = "USD";
          toCurrencyElement.value = "INR";




          });


      //fetching data from api

      const getExchangeRate =async () =>{
        const amount = fromAmountElement.value;
        const fromCurrency = fromCurrencyElement.value;
        const toCurrency = toCurrencyElement.value;
        resultElement.textContent = "Fetching Exchange Rate..."


        try{


        ///fetch data from api
        const response =await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
         const data = await response.json();
         //console.log(data)


         //logic to convert currency
         const conversionRate = data.rates[toCurrency]
          const convertedAmount =(amount * conversionRate)

          convertedAmountElement.value = convertedAmount.toFixed(2);
          resultElement.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`

        }catch(error){


        }



      }

     //getExchangeRate();
     fromAmountElement.addEventListener("input",getExchangeRate)
           fromCurrencyElement.addEventListener("change",getExchangeRate)
           toCurrencyElement.addEventListener("change",getExchangeRate)
           window.addEventListener("load",getExchangeRate)



