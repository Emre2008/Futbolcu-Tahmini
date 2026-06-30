const players = [
  { name:"Cristiano Ronaldo", clubs:["Sporting CP","Manchester United","Real Madrid","Juventus","Al Nassr"] },
  { name:"Lionel Messi", clubs:["Barcelona","PSG","Inter Miami"] },
  { name:"Neymar", clubs:["Santos","Barcelona","PSG","Al Hilal"] },
  { name:"Kylian Mbappé", clubs:["Monaco","PSG","Real Madrid"] },
  { name:"Erling Haaland", clubs:["Molde","Salzburg","Borussia Dortmund","Manchester City"] },
  { name:"Kevin De Bruyne", clubs:["Genk","Chelsea","Wolfsburg","Manchester City"] },
  { name:"Mohamed Salah", clubs:["Basel","Chelsea","Fiorentina","Roma","Liverpool"] },
  { name:"Sadio Mané", clubs:["Metz","Salzburg","Southampton","Liverpool","Bayern Munich","Al Nassr"] },
  { name:"Harry Kane", clubs:["Tottenham","Bayern Munich"] },
  { name:"Robert Lewandowski", clubs:["Lech Poznan","Borussia Dortmund","Bayern Munich","Barcelona"] },

  { name:"Karim Benzema", clubs:["Lyon","Real Madrid","Al Ittihad"] },
  { name:"Luka Modric", clubs:["Dinamo Zagreb","Tottenham","Real Madrid"] },
  { name:"Toni Kroos", clubs:["Bayern Munich","Bayer Leverkusen","Real Madrid"] },
  { name:"Sergio Ramos", clubs:["Sevilla","Real Madrid","PSG"] },
  { name:"Gerard Piqué", clubs:["Barcelona","Manchester United"] },

  { name:"Zlatan Ibrahimovic", clubs:["Malmö","Ajax","Juventus","Inter","Barcelona","AC Milan","PSG","Manchester United","LA Galaxy"] },
  { name:"Wayne Rooney", clubs:["Everton","Manchester United","DC United","Derby County"] },
  { name:"David Beckham", clubs:["Manchester United","Real Madrid","LA Galaxy","AC Milan","PSG"] },
  { name:"Nicolas Anelka", clubs:["PSG","Arsenal","Real Madrid","Liverpool","Manchester City","Fenerbahçe","Chelsea","Juventus"] },
  { name:"Didier Drogba", clubs:["Marseille","Chelsea","Shanghai Shenhua","Galatasaray"] },

  { name:"Samuel Eto'o", clubs:["Mallorca","Barcelona","Inter","Chelsea","Anzhi"] },
  { name:"Ronaldinho", clubs:["Gremio","PSG","Barcelona","AC Milan","Flamengo"] },
  { name:"Ronaldo Nazario", clubs:["Cruzeiro","PSV","Barcelona","Inter","Real Madrid","AC Milan"] },
  { name:"Kaka", clubs:["Sao Paulo","AC Milan","Real Madrid","Orlando City"] },
  { name:"Andrea Pirlo", clubs:["Inter","AC Milan","Juventus","New York City FC"] },

  { name:"Paul Pogba", clubs:["Manchester United","Juventus"] },
  { name:"Antoine Griezmann", clubs:["Real Sociedad","Atletico Madrid","Barcelona"] },
  { name:"Ousmane Dembele", clubs:["Rennes","Borussia Dortmund","Barcelona","PSG"] },
  { name:"Gareth Bale", clubs:["Southampton","Tottenham","Real Madrid","LAFC"] },
  { name:"Eden Hazard", clubs:["Lille","Chelsea","Real Madrid"] },

  { name:"Arjen Robben", clubs:["Groningen","PSV","Chelsea","Real Madrid","Bayern Munich"] },
  { name:"Franck Ribery", clubs:["Marseille","Galatasaray","Bayern Munich","Fiorentina"] },
  { name:"Thomas Müller", clubs:["Bayern Munich"] },
  { name:"Manuel Neuer", clubs:["Schalke","Bayern Munich"] },
  { name:"Philipp Lahm", clubs:["Bayern Munich"] },

  { name:"Luis Suarez", clubs:["Ajax","Liverpool","Barcelona","Atletico Madrid","Gremio"] },
  { name:"Edinson Cavani", clubs:["Palermo","Napoli","PSG","Manchester United","Valencia"] },
  { name:"Angel Di Maria", clubs:["Benfica","Real Madrid","Manchester United","PSG","Juventus"] },
  { name:"James Rodriguez", clubs:["Porto","Monaco","Real Madrid","Bayern Munich"] },
  { name:"Radamel Falcao", clubs:["River Plate","Porto","Atletico Madrid","Monaco","Chelsea"] },

  { name:"Marcelo", clubs:["Fluminense","Real Madrid"] },
  { name:"Dani Alves", clubs:["Sevilla","Barcelona","Juventus","PSG","Sao Paulo"] },
  { name:"Thiago Silva", clubs:["Fluminense","AC Milan","PSG","Chelsea"] },
  { name:"Pepe", clubs:["Maritimo","Porto","Real Madrid","Besiktas"] },
  { name:"Varane", clubs:["Lens","Real Madrid","Manchester United"] },

  { name:"Casemiro", clubs:["Sao Paulo","Real Madrid","Manchester United"] },
  { name:"Fabinho", clubs:["Fluminense","Monaco","Liverpool","Al Ittihad"] },
  { name:"Jordan Henderson", clubs:["Sunderland","Liverpool","Al Ettifaq"] },
  { name:"De Gea", clubs:["Atletico Madrid","Manchester United","Fiorentina"] },
  { name:"Buffon", clubs:["Parma","Juventus","PSG"] },

  { name:"Iker Casillas", clubs:["Real Madrid","Porto"] },
  { name:"Xavi", clubs:["Barcelona"] },
  { name:"Iniesta", clubs:["Barcelona","Vissel Kobe","Emirates"] },
  { name:"Busquets", clubs:["Barcelona","Inter Miami"] },
  { name:"Pedri", clubs:["Barcelona"] },

  { name:"Gavi", clubs:["Barcelona"] },
  { name:"Vinicius Jr", clubs:["Flamengo","Real Madrid"] },
  { name:"Rodrygo", clubs:["Santos","Real Madrid"] },
  { name:"Bellingham", clubs:["Birmingham","Borussia Dortmund","Real Madrid"] },
  { name:"Foden", clubs:["Manchester City"] },

  { name:"Haaland Sr", clubs:["Nottingham Forest","Leeds","Manchester City"] },
  { name:"Declan Rice", clubs:["West Ham","Arsenal"] },
  { name:"Bukayo Saka", clubs:["Arsenal"] },
  { name:"Martin Ødegaard", clubs:["Real Madrid","Arsenal"] },
  { name:"Jude Bellingham", clubs:["Birmingham","Borussia Dortmund","Real Madrid"] },
  { name:"Hakim Ziyech", clubs:["Twente","Ajax","Chelsea","Galatasaray"] },
  { name:"Achraf Hakimi", clubs:["Real Madrid","Borussia Dortmund","Inter","PSG"] },
  { name:"Kovacic", clubs:["Dinamo Zagreb","Inter","Real Madrid","Chelsea"] },
  { name:"Modric Jr", clubs:["Dinamo Zagreb","Real Madrid"] },
  { name:"Cesc Fabregas", clubs:["Arsenal","Barcelona","Chelsea","Monaco"] },
  { name:"Fernando Torres", clubs:["Atletico Madrid","Liverpool","Chelsea","AC Milan"] },
  { name:"David Villa", clubs:["Valencia","Barcelona","Atletico Madrid","NYCFC"] },
  { name:"Pedro", clubs:["Barcelona","Chelsea","Roma","Lazio"] },
  { name:"Alexis Sanchez", clubs:["Udinese","Barcelona","Arsenal","Manchester United","Inter"] },
  { name:"Mkhitaryan", clubs:["Dortmund","Manchester United","Arsenal","Roma","Inter"] },
  { name:"Yaya Toure", clubs:["Barcelona","Manchester City"] },
  { name:"David Silva", clubs:["Valencia","Manchester City","Real Sociedad"] },
  { name:"Sergio Aguero", clubs:["Independiente","Atletico Madrid","Manchester City","Barcelona"] },
  { name:"Tevez", clubs:["Boca Juniors","Manchester United","Manchester City","Juventus","Shanghai"] },
  { name:"Oscar", clubs:["Chelsea","Shanghai Port"] },
  { name:"Willian", clubs:["Shakhtar","Chelsea","Arsenal","Fulham"] },
  { name:"Pedro Neto", clubs:["Braga","Wolves"] },
  { name:"Joao Felix", clubs:["Benfica","Atletico Madrid","Barcelona","Chelsea"] },
  { name:"Raphinha", clubs:["Leeds","Barcelona"] },
  { name:"Gabriel Jesus", clubs:["Palmeiras","Manchester City","Arsenal"] },
  { name:"Alisson", clubs:["Roma","Liverpool"] },
  { name:"Ederson", clubs:["Benfica","Manchester City"] },
  { name:"Marquinhos", clubs:["Roma","PSG"] },
  { name:"Kimpembe", clubs:["PSG"] },
  { name:"Dybala", clubs:["Palermo","Juventus","Roma"] },
  { name:"Lautaro Martinez", clubs:["Racing","Inter"] },
  { name:"Di Maria Jr", clubs:["Benfica","Real Madrid","PSG","Juventus"] },
  { name:"Andrea Barzagli", clubs:["Pistoiese","Palermo","Wolfsburg","Juventus"] },
  { name:"Giorgio Chiellini", clubs:["Livorno","Fiorentina","Juventus","LAFC"] },
  { name:"Leonardo Bonucci", clubs:["Inter","Bari","Juventus","Milan","Union Berlin"] },
  { name:"Claudio Marchisio", clubs:["Juventus","Zenit"] },
  { name:"Alessandro Del Piero", clubs:["Juventus","Sydney FC","Delhi Dynamos"] },
  { name:"Francesco Totti", clubs:["Roma"] },
  { name:"Daniele De Rossi", clubs:["Roma","Boca Juniors"] },
  { name:"Alessandro Nesta", clubs:["Lazio","AC Milan","Montréal Impact"] },
  { name:"Filippo Inzaghi", clubs:["Juventus","AC Milan"] },
  { name:"Christian Vieri", clubs:["Inter","Lazio","Atletico Madrid","Milan"] },

  { name:"Roberto Carlos", clubs:["Inter","Real Madrid","Fenerbahçe","Corinthians"] },
  { name:"Rivaldo", clubs:["Barcelona","AC Milan","Olympiacos","Cruzeiro"] },
  { name:"Kluivert", clubs:["Ajax","Barcelona","AC Milan","Valencia"] },
  { name:"Edgar Davids", clubs:["Ajax","Juventus","Barcelona","Tottenham"] },
  { name:"Dennis Bergkamp", clubs:["Ajax","Inter","Arsenal"] },

  { name:"Ruud van Nistelrooy", clubs:["PSV","Manchester United","Real Madrid","Hamburg"] },
  { name:"Clarence Seedorf", clubs:["Ajax","Real Madrid","Inter","AC Milan"] },
  { name:"Patrick Vieira", clubs:["Cannes","Arsenal","Juventus","Inter","Manchester City"] },
  { name:"Thierry Henry", clubs:["Monaco","Juventus","Arsenal","Barcelona","NY Red Bulls"] },
  { name:"Robert Pires", clubs:["Metz","Marseille","Arsenal","Villarreal"] },

  { name:"David Trezeguet", clubs:["Monaco","Juventus","Hercules","River Plate"] },
  { name:"Pavel Nedved", clubs:["Sparta Prague","Lazio","Juventus"] },
  { name:"Luis Figo Jr", clubs:["Sporting","Barcelona","Real Madrid","Inter"] },
  { name:"Raul", clubs:["Real Madrid","Schalke","Al Sadd","NY Cosmos"] },
  { name:"Iker Muniain", clubs:["Athletic Bilbao"] },

  { name:"Fernando Hierro", clubs:["Real Madrid","Bolton","Al Rayyan"] },
  { name:"Michel Salgado", clubs:["Celta Vigo","Real Madrid","Blackburn"] },
  { name:"Guti", clubs:["Real Madrid","Besiktas"] },
  { name:"Xabi Alonso", clubs:["Real Sociedad","Liverpool","Real Madrid","Bayern Munich"] },
  { name:"Alvaro Arbeloa", clubs:["Liverpool","Real Madrid"] },

  { name:"Sergio Busquets Jr", clubs:["Barcelona","Inter Miami"] },
  { name:"Javier Mascherano", clubs:["River Plate","Corinthians","Liverpool","Barcelona","Hebei"] },
  { name:"Coutinho", clubs:["Inter","Liverpool","Barcelona","Bayern Munich","Aston Villa"] },
  { name:"Arturo Vidal", clubs:["Colo Colo","Leverkusen","Juventus","Bayern","Barcelona","Inter"] },
  { name:"Radja Nainggolan", clubs:["Piacenza","Roma","Inter","Antwerp"] },

  { name:"Kevin Strootman", clubs:["PSV","Roma","Marseille","Genoa"] },
  { name:"Wesley Sneijder Jr", clubs:["Ajax","Real Madrid","Inter","Galatasaray"] },
  { name:"Arda Guler", clubs:["Fenerbahce","Real Madrid"] },
  { name:"Kenan Yildiz", clubs:["Bayern Munich","Juventus"] },
  { name:"Cenk Tosun", clubs:["Besiktas","Everton","Crystal Palace","Frankfurt"] },

  { name:"Burak Yilmaz Jr", clubs:["Besiktas","Trabzonspor","Galatasaray","Lille"] },
  { name:"Volkan Demirel", clubs:["Fenerbahce"] },
  { name:"Selcuk Inan", clubs:["Galatasaray","Trabzonspor"] },
  { name:"Emre Mor", clubs:["Nordsjaelland","Dortmund","Celta Vigo","Fenerbahce"] },
  { name:"Yusuf Yazici", clubs:["Trabzonspor","Lille","CSKA Moscow"] },

  { name:"Marek Hamsik", clubs:["Slovan","Brescia","Napoli","Dalian","Trabzonspor"] },
  { name:"Goran Pandev", clubs:["Lazio","Inter","Napoli","Genoa"] },
  { name:"Edin Dzeko", clubs:["Teplice","Wolfsburg","Manchester City","Roma","Inter","Fenerbahce"] },
  { name:"Miralem Pjanic", clubs:["Metz","Lyon","Roma","Juventus","Barcelona"] },
  { name:"Ivan Rakitic", clubs:["Basel","Schalke","Sevilla","Barcelona","Al Shabab"] },

  { name:"Mario Mandzukic", clubs:["Dinamo Zagreb","Wolfsburg","Bayern","Atletico","Juventus","Milan"] },
  { name:"Thomas Rosicky", clubs:["Sparta Prague","Dortmund","Arsenal"] },
  { name:"Jan Koller", clubs:["Anderlecht","Dortmund","Monaco"] },
  { name:"Roberto Baggio", clubs:["Vicenza","Fiorentina","Juventus","Milan","Bologna","Inter"] },
  { name:"Franco Baresi", clubs:["AC Milan"] },

  { name:"Paolo Maldini", clubs:["AC Milan"] },
  { name:"Alessandro Costacurta", clubs:["AC Milan"] },
  { name:"Demetrio Albertini", clubs:["AC Milan","Barcelona"] },
  { name:"Andrea Pirlo Jr", clubs:["Inter","AC Milan","Juventus","NYCFC"] },
  { name:"Gennaro Gattuso", clubs:["AC Milan","Sion"] },

  { name:"Zambrotta", clubs:["Como","Juventus","Barcelona","AC Milan"] },
  { name:"Fabio Cannavaro", clubs:["Napoli","Parma","Inter","Juventus","Real Madrid","Al Ahli"] },
  { name:"Marco Materazzi", clubs:["Perugia","Inter"] },
  { name:"Alessandro Gamberini", clubs:["Fiorentina","Napoli"] },
  { name:"Riccardo Montolivo", clubs:["Atalanta","Fiorentina","Milan"] },

  { name:"Stephan El Shaarawy", clubs:["Genoa","Milan","Roma","Shanghai"] },
  { name:"Ciro Immobile", clubs:["Juventus","Torino","Dortmund","Lazio","Sevilla"] },
  { name:"Lorenzo Insigne", clubs:["Napoli","Toronto"] },
  { name:"Fabio Quagliarella", clubs:["Sampdoria","Juventus","Napoli","Torino"] },
  { name:"Antonio Cassano", clubs:["Bari","Roma","Real Madrid","Milan","Inter","Sampdoria"] },

  { name:"Giuseppe Rossi", clubs:["Manchester United","Villarreal","Fiorentina","Levante"] },
  { name:"Alberto Gilardino", clubs:["Parma","Milan","Fiorentina","Bologna"] },
  { name:"Antonio Di Natale", clubs:["Empoli","Udinese"] },
  { name:"Francesco Acerbi", clubs:["Milan","Sassuolo","Lazio","Inter"] },
  { name:"Leonardo Spinazzola", clubs:["Atalanta","Juventus","Roma"] },

  { name:"Davide Calabria", clubs:["Milan"] },
  { name:"Alessio Romagnoli", clubs:["Roma","Milan","Lazio"] },
  { name:"Gianluigi Donnarumma", clubs:["Milan","PSG"] },
  { name:"Mattia Perin", clubs:["Genoa","Juventus"] },
  { name:"Sandro Tonali", clubs:["Brescia","Milan","Newcastle"] }
  ,
  { name:"Dries Mertens", clubs:["PSV","Napoli","Galatasaray"] },
  { name:"Lucas Torreira", clubs:["Pescara","Sampdoria","Arsenal","Atletico Madrid","Galatasaray"] },
  { name:"Davinson Sanchez", clubs:["Atletico Nacional","Tottenham","Galatasaray"] },
  { name:"Kerem Aktürkoğlu", clubs:["Galatasaray","Benfica"] },
  { name:"Abdülkerim Bardakci", clubs:["Denizlispor","Konyaspor","Galatasaray"] },
  { name:"Kaan Ayhan", clubs:["Schalke","Fortuna Düsseldorf","Sassuolo","Galatasaray"] },
  { name:"Bariş Alper Yilmaz", clubs:["Ankara Demirspor","Galatasaray"] },
  { name:"Fernando Muslera", clubs:["Lazio","Galatasaray"] },

  // ⭐ FENERBAHÇE
  { name:"Edin Dzeko", clubs:["Wolfsburg","Manchester City","Roma","Fenerbahçe"] },
  { name:"Dusan Tadic", clubs:["Groningen","Twente","Southampton","Ajax","Fenerbahçe"] },
  { name:"Fred", clubs:["Internacional","Shakhtar Donetsk","Manchester United","Fenerbahçe"] },
  { name:"Sebastian Szymanski", clubs:["Legia Warsaw","Dynamo Moscow","Fenerbahçe"] },
  { name:"Dominik Livakovic", clubs:["NK Zagreb","Dinamo Zagreb","Fenerbahçe"] },
  { name:"Cengiz Ünder", clubs:["Altinordu","Basaksehir","Roma","Marseille","Fenerbahçe"] },
  { name:"Bright Osayi-Samuel", clubs:["QPR","Fenerbahçe"] },
  { name:"Ferdi Kadıoğlu", clubs:["NEC Nijmegen","Fenerbahçe","Brighton"] },
  { name:"İrfan Can Kahveci", clubs:["Başakşehir","Fenerbahçe"] },
  { name:"İsmail Yüksek", clubs:["Bursa","Fenerbahçe"] },

  // ⭐ BEŞİKTAŞ
  { name:"Ciro Immobile", clubs:["Lazio","Sevilla","Beşiktaş"] },
  { name:"Rafa Silva", clubs:["Braga","Benfica","Beşiktaş"] },
  { name:"Gedson Fernandes", clubs:["Benfica","Tottenham","Galatasaray","Beşiktaş"] },
  { name:"Arthur Masuaku", clubs:["Valenciennes","West Ham","Beşiktaş"] },
  { name:"Alex Oxlade-Chamberlain", clubs:["Southampton","Liverpool","Beşiktaş"] },
  { name:"Salih Uçan", clubs:["Fenerbahçe","Roma","Empoli","Beşiktaş"] },
  { name:"Mert Günok", clubs:["Fenerbahçe","Başakşehir","Beşiktaş"] },
  { name:"Rachid Ghezzal", clubs:["Monaco","Lyon","Leicester","Beşiktaş"] },
  { name:"Cenk Tosun", clubs:["Eintracht Frankfurt","Beşiktaş","Everton","Beşiktaş"] },

  // ⭐ TRABZONSPOR
  { name:"Uğurcan Çakır", clubs:["Trabzonspor"] },
  { name:"Paul Onuachu", clubs:["Midtjylland","Genk","Southampton","Trabzonspor"] },
  { name:"Trezeguet", clubs:["Aston Villa","Kasimpasa","Al Ahly","Trabzonspor"] },
  { name:"Stefan Savic", clubs:["Partizan","Fiorentina","Atletico Madrid","Trabzonspor"] },
  { name:"Enis Bardhi", clubs:["Levante","Trabzonspor"] },
  { name:"Edin Visca", clubs:["Sarajevo","Basaksehir","Trabzonspor"] },

  // ⭐ ADANA DEMİRSPOR
  { name:"Mario Balotelli", clubs:["Inter","Manchester City","Milan","Liverpool","Nice","Adana Demirspor"] },
  { name:"Younes Belhanda", clubs:["Montpellier","Dynamo Kyiv","Nice","Galatasaray","Adana Demirspor"] },
  { name:"Henry Onyekuru", clubs:["Everton","Monaco","Galatasaray","Olympiacos","Adana Demirspor"] },

  // ⭐ ALANYASPOR
  { name:"Efecan Karaca", clubs:["Alanyaspor"] },
  { name:"Davidson", clubs:["Wolfsburg","Alanyaspor"] },

  // ⭐ BAŞAKŞEHİR
  { name:"Mahmut Tekdemir", clubs:["Başakşehir"] },
  { name:"Başakşehir Jr Player", clubs:["Altinordu","Başakşehir"] },

  // ⭐ SİVASSPOR
  { name:"Rey Manaj", clubs:["Barcelona B","Albacete","Sivasspor"] },
  { name:"Max Gradel", clubs:["Leeds","Saint Etienne","Sivasspor"] },

  // ⭐ KASIMPAŞA
  { name:"Mbaye Diagne", clubs:["Kasımpaşa","Galatasaray","Club Brugge"] },
  { name:"Haris Hajradinovic", clubs:["Osijek","Kasımpaşa"] },

  // ⭐ ANTALYASPOR
  { name:"Gökdeniz Bayrakdar", clubs:["Antalyaspor"] },
  { name:"Fredy", clubs:["Estoril","Antalyaspor"] },

  // ⭐ GAZİANTEP
  { name:"Alexandru Maxim", clubs:["VfB Stuttgart","Mainz","Gaziantep"] },

  // ⭐ KONYASPOR
  { name:"Abdülkerim Bardakcı", clubs:["Denizlispor","Konyaspor","Galatasaray"] },

  // ⭐ TÜRK OYUNCULAR GENEL
  { name:"Arda Güler", clubs:["Fenerbahçe","Real Madrid"] },
  { name:"Kenan Yıldız", clubs:["Bayern Munich","Juventus"] },
  { name:"Orkun Kökçü", clubs:["Feyenoord","Benfica"] },
  { name:"Hakan Çalhanoğlu", clubs:["Karlsruher","Hamburg","Bayer Leverkusen","Milan","Inter"] },
  { name:"Merih Demiral", clubs:["Alcanenense","Alanyaspor","Juventus","Atalanta","Al Ahli"] },
  { name:"Cengiz Ünder", clubs:["Basaksehir","Roma","Marseille","Fenerbahçe"] },
  { name:"Kylian Mbappé", clubs:["Monaco","PSG","Real Madrid"] },
  { name:"Vinicius Jr", clubs:["Flamengo","Real Madrid"] },
  { name:"Rodrygo", clubs:["Santos","Real Madrid"] },
  { name:"Jude Bellingham", clubs:["Birmingham","Dortmund","Real Madrid"] },
  { name:"Federico Valverde", clubs:["Peñarol","Real Madrid"] },
  { name:"Eduardo Camavinga", clubs:["Rennes","Real Madrid"] },
  { name:"Aurelien Tchouameni", clubs:["Monaco","Real Madrid"] },
  { name:"Eder Militao", clubs:["Sao Paulo","Porto","Real Madrid"] },
  { name:"David Alaba", clubs:["Bayern Munich","Real Madrid"] },
  { name:"Thibaut Courtois", clubs:["Genk","Chelsea","Real Madrid"] },

  { name:"Dani Carvajal", clubs:["Real Madrid","Leverkusen","Real Madrid"] },
  { name:"Antonio Rüdiger", clubs:["Stuttgart","Chelsea","Real Madrid"] },
  { name:"Ferland Mendy", clubs:["Le Havre","Lyon","Real Madrid"] },
  { name:"Lucas Vazquez", clubs:["Real Madrid"] },
  { name:"Arda Güler", clubs:["Fenerbahçe","Real Madrid"] },

  // ⭐ BARCELONA
  { name:"Robert Lewandowski", clubs:["Znicz Pruszkow","Dortmund","Bayern Munich","Barcelona"] },
  { name:"Raphinha", clubs:["Leeds","Barcelona"] },
  { name:"Ferran Torres", clubs:["Valencia","Manchester City","Barcelona"] },
  { name:"Pedri", clubs:["Las Palmas","Barcelona"] },
  { name:"Gavi", clubs:["Barcelona"] },
  { name:"Frenkie de Jong", clubs:["Ajax","Barcelona"] },
  { name:"Ilkay Gundogan", clubs:["Dortmund","Manchester City","Barcelona"] },
  { name:"Ronald Araujo", clubs:["Boston River","Barcelona"] },
  { name:"Jules Kounde", clubs:["Sevilla","Barcelona"] },
  { name:"Marc-Andre ter Stegen", clubs:["Gladbach","Barcelona"] },

  { name:"Lamine Yamal", clubs:["Barcelona"] },
  { name:"Alejandro Balde", clubs:["Barcelona"] },
  { name:"Pedri Jr", clubs:["Las Palmas","Barcelona"] },

  // ⭐ ATLETICO MADRID
  { name:"Antoine Griezmann", clubs:["Real Sociedad","Barcelona","Atletico Madrid"] },
  { name:"Jan Oblak", clubs:["Benfica","Atletico Madrid"] },
  { name:"Alvaro Morata", clubs:["Real Madrid","Chelsea","Juventus","Atletico Madrid"] },
  { name:"Rodrigo De Paul", clubs:["Udinese","Atletico Madrid"] },
  { name:"Nahuel Molina", clubs:["Boca Juniors","Udinese","Atletico Madrid"] },
  { name:"Jose Gimenez", clubs:["Danubio","Atletico Madrid"] },
  { name:"Marcos Llorente", clubs:["Real Madrid","Atletico Madrid"] },
  { name:"Koke", clubs:["Atletico Madrid"] },

  { name:"Angel Correa", clubs:["San Lorenzo","Atletico Madrid"] },
  { name:"Memphis Depay", clubs:["PSV","Manchester United","Lyon","Barcelona","Atletico Madrid"] },

  // ⭐ ATLETIC BILBAO
  { name:"Nico Williams", clubs:["Athletic Bilbao"] },
  { name:"Inaki Williams", clubs:["Athletic Bilbao"] },
  { name:"Oihan Sancet", clubs:["Athletic Bilbao"] },
  { name:"Unai Simon", clubs:["Athletic Bilbao"] },

  // ⭐ REAL SOCIEDAD
  { name:"Mikel Oyarzabal", clubs:["Real Sociedad"] },
  { name:"Takefusa Kubo", clubs:["Real Madrid","Mallorca","Real Sociedad"] },
  { name:"Martin Zubimendi", clubs:["Real Sociedad"] },
  { name:"Brais Mendez", clubs:["Celta Vigo","Real Sociedad"] },

  // ⭐ VILLARREAL
  { name:"Gerard Moreno", clubs:["Espanyol","Villarreal"] },
  { name:"Dani Parejo", clubs:["Valencia","Villarreal"] },
  { name:"Pau Torres", clubs:["Villarreal","Aston Villa"] },
  { name:"Yeremy Pino", clubs:["Villarreal"] },

  // ⭐ SEVILLA
  { name:"Youssef En-Nesyri", clubs:["Malaga","Sevilla","Fenerbahce"] },
  { name:"Ivan Rakitic", clubs:["Basel","Schalke","Sevilla","Barcelona","Sevilla"] },
  { name:"Sergio Ramos", clubs:["Sevilla","Real Madrid","PSG"] },
  { name:"Jesus Navas", clubs:["Sevilla","Manchester City","Sevilla"] },

  // ⭐ VALENCIA
  { name:"Giorgi Mamardashvili", clubs:["Valencia"] },
  { name:"Jose Gaya", clubs:["Valencia"] },
  { name:"Hugo Duro", clubs:["Real Madrid","Getafe","Valencia"] },
  { name:"Andreas Pereira", clubs:["Manchester United","Valencia","Fulham"] },

  // ⭐ BETIS
  { name:"Isco", clubs:["Malaga","Real Madrid","Sevilla","Betis"] },
  { name:"Nabil Fekir", clubs:["Lyon","Betis"] },
  { name:"Sergio Canales", clubs:["Real Madrid","Valencia","Betis"] },

  // ⭐ GIRONA
  { name:"Artem Dovbyk", clubs:["Dynamo Kyiv","Girona"] },
  { name:"Aleix Garcia", clubs:["Manchester City","Girona"] },
  { name:"Portu", clubs:["Girona","Real Sociedad"] },

  // ⭐ GETAFE
  { name:"Mason Greenwood", clubs:["Manchester United","Getafe"] },
  { name:"Enes Unal", clubs:["Getafe","Villarreal"] },

  // ⭐ CADIZ / MID / LOWER
  { name:"Alvaro Negredo", clubs:["Real Madrid","Sevilla","Valencia","Cadiz"] },
  { name:"Lucas Perez", clubs:["Deportivo","Arsenal","Cadiz"] },

  // ⭐ EXTRA LA LIGA STARS
  { name:"Luis Suarez", clubs:["Ajax","Liverpool","Barcelona","Atletico Madrid","Gremio"] },
  { name:"Karim Benzema", clubs:["Lyon","Real Madrid","Al Ittihad"] },
  { name:"Eden Hazard", clubs:["Lille","Chelsea","Real Madrid"] },
  { name:"James Rodriguez", clubs:["Porto","Monaco","Real Madrid","Bayern Munich"] },
  { name:"Angel Di Maria", clubs:["Benfica","Real Madrid","PSG","Juventus"] },

  { name:"Marcelo", clubs:["Fluminense","Real Madrid"] },
  { name:"Casemiro", clubs:["Sao Paulo","Real Madrid","Manchester United"] },
 
   // ⭐ BAYERN MUNICH
  { name:"Harry Kane", clubs:["Tottenham","Bayern Munich"] },
  { name:"Jamal Musiala", clubs:["Chelsea","Bayern Munich"] },
  { name:"Joshua Kimmich", clubs:["Stuttgart","RB Leipzig","Bayern Munich"] },
  { name:"Leon Goretzka", clubs:["Bochum","Schalke","Bayern Munich"] },
  { name:"Serge Gnabry", clubs:["Arsenal","West Brom","Werder Bremen","Bayern Munich"] },
  { name:"Kingsley Coman", clubs:["PSG","Juventus","Bayern Munich"] },
  { name:"Leroy Sane", clubs:["Schalke","Manchester City","Bayern Munich"] },
  { name:"Thomas Muller", clubs:["Bayern Munich"] },
  { name:"Manuel Neuer", clubs:["Schalke","Bayern Munich"] },
  { name:"Dayot Upamecano", clubs:["Valenciennes","RB Leipzig","Bayern Munich"] },

  { name:"Matthijs de Ligt", clubs:["Ajax","Juventus","Bayern Munich"] },
  { name:"Kim Min-jae", clubs:["Fenerbahce","Napoli","Bayern Munich"] },
  { name:"Alphonso Davies", clubs:["Vancouver Whitecaps","Bayern Munich"] },

  // ⭐ BORUSSIA DORTMUND
  { name:"Erling Haaland", clubs:["Molde","Salzburg","Borussia Dortmund","Manchester City"] },
  { name:"Jude Bellingham", clubs:["Birmingham","Borussia Dortmund","Real Madrid"] },
  { name:"Marco Reus", clubs:["Borussia Mönchengladbach","Borussia Dortmund"] },
  { name:"Mats Hummels", clubs:["Bayern Munich","Borussia Dortmund"] },
  { name:"Julian Brandt", clubs:["Leverkusen","Borussia Dortmund"] },
  { name:"Niclas Fullkrug", clubs:["Werder Bremen","Borussia Dortmund"] },
  { name:"Gregor Kobel", clubs:["Hoffenheim","Stuttgart","Borussia Dortmund"] },

  // ⭐ RB LEIPZIG
  { name:"Dominik Szoboszlai", clubs:["Salzburg","RB Leipzig","Liverpool"] },
  { name:"Christopher Nkunku", clubs:["PSG","RB Leipzig","Chelsea"] },
  { name:"Timo Werner", clubs:["Stuttgart","RB Leipzig","Chelsea","RB Leipzig"] },
  { name:"Josko Gvardiol", clubs:["Dinamo Zagreb","RB Leipzig","Manchester City"] },
  { name:"Xavi Simons", clubs:["PSG","PSV","RB Leipzig"] },

  // ⭐ BAYER LEVERKUSEN
  { name:"Florian Wirtz", clubs:["Koln","Bayer Leverkusen"] },
  { name:"Jeremie Frimpong", clubs:["Manchester City","Celtic","Bayer Leverkusen"] },
  { name:"Granit Xhaka", clubs:["Basel","Borussia M'gladbach","Arsenal","Bayer Leverkusen"] },
  { name:"Victor Boniface", clubs:["Bodo/Glimt","Union SG","Bayer Leverkusen"] },

  // ⭐ UNION BERLIN
  { name:"Robin Gosens", clubs:["Atalanta","Inter","Union Berlin"] },
  { name:"Kevin Volland", clubs:["Hoffenheim","Monaco","Union Berlin"] },

  // ⭐ EINTRACHT FRANKFURT
  { name:"Randal Kolo Muani", clubs:["Nantes","Eintracht Frankfurt","PSG"] },
  { name:"Mario Gotze", clubs:["Borussia Dortmund","Bayern Munich","PSV","Eintracht Frankfurt"] },
  { name:"Luka Jovic", clubs:["Red Star Belgrade","Benfica","Eintracht Frankfurt","Real Madrid"] },

  // ⭐ SCHALKE / GLADBACH / OTHER
  { name:"Manuel Akanji", clubs:["Basel","Borussia Dortmund","Manchester City"] },
  { name:"Breel Embolo", clubs:["Basel","Schalke","Monaco"] },
  { name:"Jonas Hofmann", clubs:["Hoffenheim","Borussia Dortmund","Bayer Leverkusen"] },

  { name:"Alassane Plea", clubs:["Lille","Nice","Borussia M'gladbach"] },
  { name:"Marcus Thuram", clubs:["Guingamp","Borussia M'gladbach","Inter"] },

  // ⭐ STUTTGART
  { name:"Serhou Guirassy", clubs:["Lille","Amiens","Stuttgart","Borussia Dortmund"] },
  { name:"Wataru Endo", clubs:["Urawa Reds","Stuttgart","Liverpool"] },

  // ⭐ WOLFSBURG
  { name:"Maximilian Arnold", clubs:["Wolfsburg"] },
  { name:"Kevin De Bruyne", clubs:["Genk","Chelsea","Wolfsburg","Manchester City"] },

  // ⭐ MAINZ / FREIBURG
  { name:"Jonathan Burkardt", clubs:["Mainz"] },
  { name:"Vincenzo Grifo", clubs:["Hoffenheim","Freiburg"] },
  { name:"Nico Schlotterbeck", clubs:["Freiburg","Borussia Dortmund"] },

  // ⭐ LEIPZIG / YOUNG TALENTS
  { name:"Benjamin Sesko", clubs:["Domzale","Salzburg","RB Leipzig"] },
  { name:"Lois Openda", clubs:["Club Brugge","Lens","RB Leipzig"] },

  // ⭐ EXTRA GLOBAL PLAYERS (Bundesliga geçmişli)
  { name:"Robert Lewandowski", clubs:["Lech Poznan","Borussia Dortmund","Bayern Munich","Barcelona"] },
  { name:"Sadio Mane", clubs:["Metz","Salzburg","Southampton","Liverpool","Bayern Munich","Al Nassr"] },
  { name:"Thiago Alcantara", clubs:["Barcelona","Bayern Munich","Liverpool"] },
  { name:"David Alaba", clubs:["Bayern Munich","Real Madrid"] },
  { name:"Xabi Alonso", clubs:["Real Sociedad","Liverpool","Real Madrid","Bayern Munich"] },

  // ⭐ TÜRK / KARIYERLİLER
  { name:"Hakan Calhanoglu", clubs:["Karlsruher","Hamburg","Bayer Leverkusen","AC Milan","Inter"] },
  { name:"Ozan Kabak", clubs:["Galatasaray","Schalke","Liverpool","Norwich"] },
  { name:"Emre Can", clubs:["Bayern Munich","Liverpool","Juventus","Borussia Dortmund"] },

  // ⭐ GENİŞ HAVUZ
  { name:"Andre Silva", clubs:["Porto","AC Milan","Sevilla","RB Leipzig","Frankfurt"] },
  { name:"Dani Olmo", clubs:["Barcelona","Dinamo Zagreb","RB Leipzig"] },
  { name:"Angelino", clubs:["Manchester City","RB Leipzig","Galatasaray","Roma"] },
  { name:"Ibrahima Konate", clubs:["Sochaux","RB Leipzig","Liverpool"] },
  { name:"Dayot Upamecano Jr", clubs:["Valenciennes","RB Leipzig","Bayern Munich"] },
  
 
   // ⭐ MANCHESTER CITY
  { name:"Erling Haaland", clubs:["Bryne","Molde","Salzburg","Borussia Dortmund","Manchester City"] },
  { name:"Kevin De Bruyne", clubs:["Genk","Chelsea","Werder Bremen","Wolfsburg","Manchester City"] },
  { name:"Phil Foden", clubs:["Manchester City"] },
  { name:"Bernardo Silva", clubs:["Benfica","Monaco","Manchester City"] },
  { name:"Rodri", clubs:["Villarreal","Atletico Madrid","Manchester City"] },
  { name:"Jack Grealish", clubs:["Aston Villa","Manchester City"] },
  { name:"Ruben Dias", clubs:["Benfica","Manchester City"] },
  { name:"Ederson", clubs:["Rio Ave","Benfica","Manchester City"] },

  // ⭐ MANCHESTER UNITED
  { name:"Bruno Fernandes", clubs:["Boavista","Udinese","Sampdoria","Sporting","Manchester United"] },
  { name:"Marcus Rashford", clubs:["Manchester United"] },
  { name:"Casemiro", clubs:["Sao Paulo","Real Madrid","Manchester United"] },
  { name:"Lisandro Martinez", clubs:["Newell's","Ajax","Manchester United"] },
  { name:"Rasmus Hojlund", clubs:["Sturm Graz","Atalanta","Manchester United"] },
  { name:"Mason Mount", clubs:["Chelsea","Manchester United"] },
  { name:"Andre Onana", clubs:["Ajax","Inter","Manchester United"] },

  // ⭐ LIVERPOOL
  { name:"Mohamed Salah", clubs:["Al Mokawloon","Basel","Chelsea","Fiorentina","Roma","Liverpool"] },
  { name:"Virgil van Dijk", clubs:["Groningen","Celtic","Southampton","Liverpool"] },
  { name:"Alisson", clubs:["Internacional","Roma","Liverpool"] },
  { name:"Trent Alexander-Arnold", clubs:["Liverpool"] },
  { name:"Darwin Nunez", clubs:["Penarol","Almeria","Benfica","Liverpool"] },
  { name:"Dominik Szoboszlai", clubs:["Salzburg","RB Leipzig","Liverpool"] },
  { name:"Luis Diaz", clubs:["Barranquilla","Junior","Porto","Liverpool"] },

  // ⭐ ARSENAL
  { name:"Bukayo Saka", clubs:["Arsenal"] },
  { name:"Martin Odegaard", clubs:["Strømsgodset","Real Madrid","Arsenal"] },
  { name:"Declan Rice", clubs:["West Ham","Arsenal"] },
  { name:"Gabriel Jesus", clubs:["Palmeiras","Manchester City","Arsenal"] },
  { name:"William Saliba", clubs:["Saint Etienne","Arsenal","Nice"] },
  { name:"Ben White", clubs:["Brighton","Leeds","Arsenal"] },
  { name:"Kai Havertz", clubs:["Leverkusen","Chelsea","Arsenal"] },

  // ⭐ CHELSEA
  { name:"Enzo Fernandez", clubs:["River Plate","Benfica","Chelsea"] },
  { name:"Cole Palmer", clubs:["Manchester City","Chelsea"] },
  { name:"Raheem Sterling", clubs:["Liverpool","Manchester City","Chelsea"] },
  { name:"Reece James", clubs:["Chelsea"] },
  { name:"Nicolas Jackson", clubs:["Villarreal","Chelsea"] },
  { name:"Moisés Caicedo", clubs:["Independiente del Valle","Brighton","Chelsea"] },

  // ⭐ TOTTENHAM
  { name:"Harry Kane", clubs:["Tottenham","Bayern Munich"] },
  { name:"Son Heung-min", clubs:["Hamburg","Bayer Leverkusen","Tottenham"] },
  { name:"James Maddison", clubs:["Coventry","Norwich","Leicester","Tottenham"] },
  { name:"Cristian Romero", clubs:["Belgrano","Genoa","Atalanta","Tottenham"] },
  { name:"Dejan Kulusevski", clubs:["Atalanta","Parma","Juventus","Tottenham"] },

  // ⭐ NEWCASTLE
  { name:"Alexander Isak", clubs:["AIK","Borussia Dortmund","Real Sociedad","Newcastle"] },
  { name:"Bruno Guimaraes", clubs:["Atletico Paranaense","Lyon","Newcastle"] },
  { name:"Kieran Trippier", clubs:["Manchester City","Barnsley","Burnley","Tottenham","Newcastle"] },
  { name:"Sandro Tonali", clubs:["Brescia","Milan","Newcastle"] },

  // ⭐ ASTON VILLA
  { name:"Ollie Watkins", clubs:["Exeter","Brentford","Aston Villa"] },
  { name:"Douglas Luiz", clubs:["Vasco","Manchester City","Girona","Aston Villa"] },
  { name:"Emiliano Martinez", clubs:["Arsenal","Getafe","Reading","Aston Villa"] },

  // ⭐ WEST HAM
  { name:"Jarrod Bowen", clubs:["Hereford","Hull","West Ham"] },
  { name:"Lucas Paqueta", clubs:["Flamengo","AC Milan","Lyon","West Ham"] },

  // ⭐ BRIGHTON
  { name:"Kaoru Mitoma", clubs:["Kawasaki Frontale","Brighton"] },
  { name:"Evan Ferguson", clubs:["Bohemians","Brighton"] },

  // ⭐ EVERTON
  { name:"Jordan Pickford", clubs:["Sunderland","Everton"] },
  { name:"Dominic Calvert-Lewin", clubs:["Sheffield United","Everton"] },

  // ⭐ WOLVES
  { name:"Matheus Cunha", clubs:["Sion","RB Leipzig","Atletico Madrid","Wolves"] },
  { name:"Pedro Neto", clubs:["Braga","Lazio","Wolves"] },

  // ⭐ FULHAM
  { name:"Joao Palhinha", clubs:["Sporting","Fulham"] },
  { name:"Aleksandar Mitrovic", clubs:["Partizan","Newcastle","Fulham","Al Hilal"] },

  // ⭐ BURNLEY
  { name:"James Trafford", clubs:["Manchester City","Bolton","Burnley"] },

  // ⭐ BRENTFORD
  { name:"Ivan Toney", clubs:["Northampton","Peterborough","Brentford"] },
  { name:"Bryan Mbeumo", clubs:["Troyes","Brentford"] },

  // ⭐ NOTTINGHAM FOREST
  { name:"Morgan Gibbs-White", clubs:["Wolves","Swansea","Sheffield United","Nottingham Forest"] },
  { name:"Taiwo Awoniyi", clubs:["Liverpool","Union Berlin","Nottingham Forest"] },

  // ⭐ BORNEMOUTH
  { name:"Dominic Solanke", clubs:["Chelsea","Liverpool","Bournemouth"] },
  { name:"Antoine Semenyo", clubs:["Bristol City","Bournemouth"] },

  // ⭐ EXTRA GLOBAL PLAYERS EPL CONNECTION
  { name:"Cristiano Ronaldo", clubs:["Sporting","Manchester United","Real Madrid","Juventus","Al Nassr"] },
  { name:"Zlatan Ibrahimovic", clubs:["Malmo","Ajax","Juventus","Inter","Barcelona","PSG","Manchester United","LA Galaxy"] },
  { name:"Wayne Rooney", clubs:["Everton","Manchester United","DC United"] },
  { name:"David Beckham", clubs:["Manchester United","Real Madrid","LA Galaxy","PSG"] },
  { name:"Nicolas Anelka", clubs:["PSG","Arsenal","Real Madrid","Liverpool","Manchester City","Chelsea"] },


   { name:"Kylian Mbappé", clubs:["Monaco","PSG","Real Madrid"] },
  { name:"Ousmane Dembele", clubs:["Rennes","Dortmund","Barcelona","PSG"] },
  { name:"Gonçalo Ramos", clubs:["Benfica","PSG"] },
  { name:"Vitinha", clubs:["Porto","PSG"] },
  { name:"Achraf Hakimi", clubs:["Real Madrid","Dortmund","Inter","PSG"] },
  { name:"Marquinhos", clubs:["Corinthians","PSG"] },
  { name:"Nuno Mendes", clubs:["Sporting CP","PSG"] },
  { name:"Lucas Hernandez", clubs:["Atletico Madrid","Bayern Munich","PSG"] },
  { name:"Gianluigi Donnarumma", clubs:["Milan","PSG"] },
  { name:"Bradley Barcola", clubs:["Lyon","PSG"] },

  // ⭐ MONACO
  { name:"Wissam Ben Yedder", clubs:["Toulouse","Sevilla","Monaco"] },
  { name:"Aleksandr Golovin", clubs:["CSKA Moscow","Monaco"] },
  { name:"Takumi Minamino", clubs:["Salzburg","Liverpool","Monaco"] },
  { name:"Youssouf Fofana", clubs:["Strasbourg","Monaco"] },
  { name:"Axel Disasi", clubs:["Reims","Monaco","Chelsea"] },
  { name:"Vanderson", clubs:["Gremio","Monaco"] },

  // ⭐ MARSEILLE
  { name:"Pierre-Emerick Aubameyang", clubs:["Saint Etienne","Dortmund","Arsenal","Barcelona","Chelsea","Marseille"] },
  { name:"Dimitri Payet", clubs:["Nantes","Saint Etienne","Lille","West Ham","Marseille"] },
  { name:"Leonardo Balerdi", clubs:["Dortmund","Marseille"] },
  { name:"Ismaila Sarr", clubs:["Metz","Rennes","Watford","Marseille"] },
  { name:"Jonathan Clauss", clubs:["Lens","Marseille"] },
  { name:"Javier Rabiot", clubs:["PSG","Juventus","Marseille"] },

  // ⭐ LYON
  { name:"Alexandre Lacazette", clubs:["Lyon","Arsenal","Lyon"] },
  { name:"Rayan Cherki", clubs:["Lyon"] },
  { name:"Maxence Caqueret", clubs:["Lyon"] },
  { name:"Corentin Tolisso", clubs:["Lyon","Bayern Munich","Lyon"] },
  { name:"Nicolas Tagliafico", clubs:["Independiente","Ajax","Lyon"] },

  // ⭐ LILLE
  { name:"Jonathan David", clubs:["Gent","Lille"] },
  { name:"Edon Zhegrova", clubs:["Basel","Lille"] },
  { name:"Angel Gomes", clubs:["Manchester United","Lille"] },
  { name:"Benjamin Andre", clubs:["Ajaccio","Rennes","Lille"] },
  { name:"Tiago Santos", clubs:["Estoril","Lille"] },

  // ⭐ RENNES
  { name:"Jeremy Doku", clubs:["Anderlecht","Rennes","Manchester City"] },
  { name:"Martin Terrier", clubs:["Lyon","Rennes"] },
  { name:"Arnaud Kalimuendo", clubs:["PSG","Lens","Rennes"] },
  { name:"Lovro Majer", clubs:["Dinamo Zagreb","Rennes"] },

  // ⭐ NICE
  { name:"Khephren Thuram", clubs:["Nice"] },
  { name:"Terem Moffi", clubs:["Lorient","Nice"] },
  { name:"Sofiane Diop", clubs:["Monaco","Nice"] },
  { name:"Morgan Sanson", clubs:["Marseille","Aston Villa","Nice"] },

  // ⭐ LENS
  { name:"Lois Openda", clubs:["Club Brugge","Lens","RB Leipzig"] },
  { name:"Seko Fofana", clubs:["Udinese","Lens","Al Nassr"] },
  { name:"Facundo Medina", clubs:["Talleres","Lens"] },

  // ⭐ STRASBOURG
  { name:"Habib Diarra", clubs:["Strasbourg"] },
  { name:"Emanuel Emegha", clubs:["Sturm Graz","Strasbourg"] },
  { name:"Dilane Bakwa", clubs:["Bordeaux","Strasbourg"] },

  // ⭐ NANTES
  { name:"Mostafa Mohamed", clubs:["Zamalek","Galatasaray","Nantes"] },
  { name:"Ludovic Blas", clubs:["Guingamp","Nantes","Rennes"] },

  // ⭐ TOULOUSE
  { name:"Thijs Dallinga", clubs:["Excelsior","Toulouse"] },
  { name:"Zakaria Aboukhlal", clubs:["AZ Alkmaar","Toulouse"] },

  // ⭐ MONTPELLIER
  { name:"Teji Savanier", clubs:["Nimes","Montpellier"] },
  { name:"Wahbi Khazri", clubs:["Bordeaux","Sunderland","Saint Etienne","Montpellier"] },

  // ⭐ REIMS
  { name:"Yehvann Diouf", clubs:["Reims"] },
  { name:"Marshall Munetsi", clubs:["Stade Reims"] },

  // ⭐ LORIENT
  { name:"Enzo Le Fee", clubs:["Lorient","Rennes"] },
  { name:"Ibrahima Kone", clubs:["Lorient"] },

  // ⭐ METZ
  { name:"Georges Mikautadze", clubs:["Metz","Ajax","Metz"] },

  // ⭐ CLERMONT
  { name:"Muhammed Cham", clubs:["Clermont"] },

  // ⭐ LE HAVRE
  { name:"Christopher Operi", clubs:["Le Havre"] },

  // ⭐ EXTRA STARS (Ligue 1 geçmişli)
  { name:"Lionel Messi", clubs:["Barcelona","PSG","Inter Miami"] },
  { name:"Neymar Jr", clubs:["Santos","Barcelona","PSG","Al Hilal"] },
  { name:"Edinson Cavani", clubs:["Palermo","Napoli","PSG","Manchester United"] },
  { name:"Angel Di Maria", clubs:["Benfica","Real Madrid","Manchester United","PSG","Juventus"] },
  { name:"Zlatan Ibrahimovic", clubs:["Malmo","Ajax","Juventus","Inter","Barcelona","PSG","Manchester United","LA Galaxy"] },
  { name:"Thiago Silva", clubs:["Fluminense","AC Milan","PSG","Chelsea"] },
  { name:"Marco Verratti", clubs:["Pescara","PSG","Al Arabi"] },
  { name:"Keylor Navas", clubs:["Albacete","Levante","Real Madrid","PSG"] },
  { name:"Sergio Ramos", clubs:["Sevilla","Real Madrid","PSG"] },
  { name:"Fabian Ruiz", clubs:["Betis","Napoli","PSG"] }
    





 
];

let currentClubs = [];
let correctPlayers = [];

function newGame() {

    let c1, c2, common = [];

    while(true){
        let p = players[Math.floor(Math.random()*players.length)];

        c1 = p.clubs[Math.floor(Math.random()*p.clubs.length)];
        c2 = p.clubs[Math.floor(Math.random()*p.clubs.length)];

        if(c1 !== c2){

            common = players.filter(pl =>
                pl.clubs.includes(c1) && pl.clubs.includes(c2)
            );

            if(common.length > 0){
                break;
            }
        }
    }

    currentClubs = [c1, c2];
    correctPlayers = common.map(p => p.name);

    document.getElementById("clubs").innerHTML = `
        <div class="club-box">${c1}</div>
        <span class="vs">VS</span>
        <div class="club-box">${c2}</div>
    `;

    document.getElementById("result").innerText = "";
    document.getElementById("guess").value = "";
}

function check() {

    let guess = document.getElementById("guess").value.toLowerCase();

    let found = correctPlayers.some(p =>
        p.toLowerCase() === guess
    );

    if(found){
        document.getElementById("result").innerText = "Doğru! 🎉";
    } else {
        document.getElementById("result").innerText =
            "Yanlış 😄 Doğru: " + correctPlayers.join(", ");
    }
}

newGame();