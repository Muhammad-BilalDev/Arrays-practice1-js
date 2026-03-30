var cityName = [ "Karachi", "Lahore", , "Rawalpind", "Islamabad", "Peshawar", "Quetta", "London", " Paris"]

// cityName.push("Sialkot")
cityName.unshift("Berlin")
cityName.shift()
cityName.unshift("Gujranwala")
cityName.pop()
cityName.pop()
cityName.push("Sialkot")
cityName.push("Abbottabad")
cityName.push("Hyderabad")

// document.writeln(cityName.length)
document.writeln(cityName[0]," ", cityName[1]," ",cityName[2]," ", cityName[3], " ",cityName[4]," ", cityName[5]," ",cityName[6]," ",cityName[7]," ", cityName[8], " ", cityName[9]," ", cityName[10], )
