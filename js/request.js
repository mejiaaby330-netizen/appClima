const key = 'cbe3dd267a18f6c89943b3eff94f1ed7';

const requestCity = async (city) => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=es`);
    return await res.json();
}

const requestForecast = async (city) => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&lang=es`);
    return await res.json();
}