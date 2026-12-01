let menu_icon = document.querySelector('svg.menu');
console.log(menu_icon);

let navigation = document.querySelector('nav');
let header = document.querySelector('header');

function toggleNav() {
	console.log('Toggle!');
	navigation.classList.toggle('expand');
	header.classList.toggle('expand');
}

menu_icon.addEventListener('click', toggleNav);

let logo = document.getElementById('team-logo');
let text = document.getElementById('team');
let links = document.querySelectorAll('.team-websites');
let websiteText = document.getElementById('websites');

let button = document.querySelector('button');

button.addEventListener('click', randomTeam);

function randomTeam() {
	let randomLogo = Math.floor(Math.random() * 14);
	let image;
	let teamName;
	let wikipedia;
	let team;
	let website;

      if (randomLogo == 0) {
        image = 'logos/logo.svg';
				teamName = 'You got the Atlanta Dream!';
				wikipedia = 'https://en.wikipedia.org/wiki/Atlanta_Dream';
				team = 'https://dream.wnba.com/';
				website = 'https://www.wnba.com/team/1611661330/atlanta-dream';
      } else if (randomLogo == 1) {
        image = 'logos/logo (1).svg';
				teamName = 'You got the Dallas Wings!';
				wikipedia = 'https://en.wikipedia.org/wiki/Dallas_Wings';
				team = 'https://wings.wnba.com/';
				website = 'https://www.wnba.com/team/1611661321';
      } else if (randomLogo == 2) {
        image = 'logos/logo (2).svg';
				teamName = 'You got the Chicago Sky!';
				wikipedia = 'https://en.wikipedia.org/wiki/Chicago_Sky';
				team = 'https://sky.wnba.com/';
				website = 'https://www.wnba.com/team/1611661329';
      } else if (randomLogo == 3) {
        image = 'logos/logo (3).svg';
				teamName = 'You got the Golden State Valkyries!';
				wikipedia = 'https://en.wikipedia.org/wiki/Golden_State_Valkyries';
				team = 'https://valkyries.wnba.com/';
				website = 'https://www.wnba.com/team/1611661331';
      } else if (randomLogo == 4) {
        image = 'logos/logo (14).svg';
				teamName = 'You got the Minnesota Lynx!';
				wikipedia = 'https://en.wikipedia.org/wiki/Minnesota_Lynx';
				team = 'https://lynx.wnba.com/';
				website = 'https://www.wnba.com/team/1611661324/minnesota-lynx';
      } else if (randomLogo == 5) {
        image = 'logos/logo (5).svg';
				teamName = 'You got the Las Vegas Aces!';
				wikipedia = 'https://en.wikipedia.org/wiki/Las_Vegas_Aces';
				team = 'https://aces.wnba.com/';
				website = 'https://www.wnba.com/team/1611661319';
      } else if (randomLogo == 6) {
        image = 'logos/logo (6).svg';
				teamName = 'You got the Indiana Fever!';
				wikipedia = 'https://en.wikipedia.org/wiki/Indiana_Fever';
				team = 'https://fever.wnba.com/';
				website = 'https://www.wnba.com/team/1611661325';
      } else if (randomLogo == 7) {
        image = 'logos/logo (7).svg';
				teamName = 'You got the Los Angeles Sparks!';
				wikipedia = 'https://en.wikipedia.org/wiki/Los_Angeles_Sparks';
				team = 'https://sparks.wnba.com/';
				website = 'https://www.wnba.com/team/1611661320';
      } else if (randomLogo == 8) {
        image = 'logos/logo (8).svg';
				teamName = 'You got the New York Liberty!';
				wikipedia = 'https://en.wikipedia.org/wiki/New_York_Liberty';
				team = 'https://liberty.wnba.com/';
				website = 'https://www.wnba.com/team/1611661313';
      } else if (randomLogo == 9) {
        image = 'logos/logo (9).svg';
				teamName = 'You got the Phoenix Mercury!';
				wikipedia = 'https://en.wikipedia.org/wiki/Phoenix_Mercury';
				team = 'https://mercury.wnba.com/';
				website = 'https://www.wnba.com/team/1611661317';
      } else if (randomLogo == 10) {
        image = 'logos/logo (10).svg';
				teamName = 'You got the Washington Mystics!';
				wikipedia = 'https://en.wikipedia.org/wiki/Washington_Mystics';
				team = 'https://mystics.wnba.com/';
				website = 'https://www.wnba.com/team/1611661322';
      } else if (randomLogo == 11) {
        image = 'logos/logo (11).svg';
				teamName = 'You got the Portland Fire!';
				wikipedia = 'https://en.wikipedia.org/wiki/Portland_Fire';
				team = 'https://fire.wnba.com/';
				website = 'https://www.wnba.com/team/1611661327';
      } else if (randomLogo == 12) {
        image = 'logos/logo (12).svg';
				teamName = 'You got the Seattle Storm!';
				wikipedia = 'https://en.wikipedia.org/wiki/Seattle_Storm';
				team = 'https://storm.wnba.com/';
				website = 'https://www.wnba.com/team/1611661328/seattle-storm';
      } else if (randomLogo == 13) {
        image = 'logos/logo (13).svg';
				teamName = 'You got the Toronto Tempo!';
				wikipedia = 'https://en.wikipedia.org/wiki/Toronto_Tempo';
				team = 'https://tempo.wnba.com/';
				website = 'https://www.wnba.com/team/1611661332';
			}

      logo.src = image; 
			text.textContent = teamName;
			websiteText.textContent = "Learn more about them here:";
			links[0].href = wikipedia;
			links[1].href = website;
			links[2].href = team;
}