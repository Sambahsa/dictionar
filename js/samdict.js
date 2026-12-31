let dictionary, language, re, qrcode;
const tables = ["#results_sam", "#results_nat"];
const languages = {
	en:	["English",	"English"],
	fr:	["French",	"French"],
	es:	["Spanish",	"Spanish"],
	pt:	["Portuguese",	"Portuguese"],
};

$(document).ready(function() {
	$("#searchfield").focus();
	$("#searchfield").on("keypress", function(event) {
		if(event.key === "Enter") {
			event.preventDefault();
			$("#searchbutton").click();
		}
	});

	const details = document.getElementById("word_details");
	$(".results_table").on("click", ".headword", function() {
		showWord(details, this.textContent.trim());
	});
	details.addEventListener("click", event => {
		const rect = details.getBoundingClientRect();
		if(event.target === details && (event.clientX < rect.left || event.clientX > rect.right ||
			event.clientY < rect.top || event.clientY > rect.bottom))
			details.close();
	});

	$("body").on("keydown", function(event) {
		if(!details.open && event.target === document.body && event.key.length === 1 &&
			!event.ctrlKey && !event.metaKey && !event.altKey)
			$("#searchfield").focus();
	});

	$("#dictselector").on("change", function() {
		loadDict($( this ).val(), true);
	});

	$("input:checkbox").on("change", function() {
		doSearch(true);
	});

	$(window).on("popstate", function(e) {
		const state = e.originalEvent.state;
		if(state) {
			$("#searchfield").val(state.q);

			if(state.d != language)
				loadDict(state.d, false);
			else
				doSearch(false);
		}
	});

	const sp = new URLSearchParams(location.search);
	if(sp.has("q"))
		$("#searchfield").val(sp.get("q"));

	if(sp.has("d") && sp.get("d") in languages)
		language = sp.get("d");
	else
		language = localStorage.getItem("sm_language");

	if(!language)
		language = "en";

	history.replaceState({ d: language, q: $("#searchfield").val() }, "", document.location.href);
	loadDict(language, false);
});

function decodeCell(value) {
	// Only unwrap complete TSV quotes. Keep malformed or partial quotes literal.
	if(/^"(?:[^"]|"")*"$/.test(value))
		return value.slice(1, -1).replace(/""/g, '"');
	return value;
}

function parseDictionary(text) {
	// Each physical line is an entry, even when a definition has a stray quote.
	const rows = [];
	for(const line of text.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/)) {
		if(!line.trim())
			continue;
		const [word, definition = ""] = line.split("\t", 2);
		rows.push([decodeCell(word), decodeCell(definition)]);
	}
	return rows;
}

function loadDict(lang, history) {
	language = lang;
	$.get("data/sam-" + lang + ".tsv", function(text) {
		if(lang !== language)
			return;
		dictionary = parseDictionary(text);

		if(history)
			pushHistory();

		$(".natlang").text(languages[language][0]);
		$(".natlang_lower").text(languages[language][1]);
		$("#dictselector").val(language);

		localStorage.setItem("sm_language", language);

		doSearch(false);
	}, "text");
}

function pushHistory() {
	const url = new URL(location);
	url.searchParams.set("d", language);
	if($("#searchfield").val().length > 0)
		url.searchParams.set("q", $("#searchfield").val());
	else
		if(url.searchParams.has("q"))
			url.searchParams.delete("q");
	history.pushState({ d: language, q: $("#searchfield").val() }, "", url);
}

function searchSam(entry) {
	return re.test(entry[0]);
}

function searchNat(entry) {
	return re.test(entry[1]);
}

function doSearch(history) {
	$("#searchfield").focus();
	$("#searchfield").select();
	$(".results_table").hide();
	$("#noresults").hide();

	if(qrcode)
		hideQR();

	if(history)
		pushHistory();

	const query_raw = $("#searchfield").val();
	const query = query_raw.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\*/g, ".*?");

	if(query.length > 0) {
		re = new RegExp("(^|\\P{L})(" + query + ")($|\\P{L})", "ui");

		const results = [[], []]
		if($("#search_sam").is(":checked"))
			results[0] = dictionary.filter(searchSam);
		if($("#search_nat").is(":checked"))
			results[1] = dictionary.filter(searchNat);

		$(document).prop("title", query_raw + " – SamDict");

		if(results[0].length > 0 || results[1].length > 0) {
			$(".results_table tr:has(td)").remove();

			const re_start = new RegExp("^" + query + "($|\\P{L})", "ui");
			results.forEach(function(ra, i) {
				if(ra.length > 0) {
					const entries = [[], []];
					const highlight = $("#highlight_term").is(":checked");
					ra.sort(function(a, b){return a[i].toLowerCase() < b[i].toLowerCase() ? -1 : 1});
					ra.forEach(function(r) {
						if(re_start.test(r[i]))
							entries[0].push(r);
						else
							entries[1].push(r);
					});
					entries.forEach(function(e) {
						e.forEach(function(r) {

							const row = document.createElement("tr");
							for(const column of [i, 1-i]) {
								const cell = row.insertCell();
								let target = cell;
								if(column === 0) {
									target = document.createElement("button");
									target.className = "headword";
									target.setAttribute("aria-haspopup", "dialog");
									cell.append(target);
								}
								const value = r[column];
								const match = highlight && column === i && re.exec(value);
								if(match) {
									const start = match.index + match[1].length;
									const bold = document.createElement("b");
									bold.textContent = match[2];
									target.append(value.slice(0, start), bold, value.slice(start + match[2].length));
								} else {
									target.textContent = value;
								}
							}
							$(tables[i]).append(row);
						});
					});
					$(tables[i]).show();
				}
			});
		}
		else {
			$("#noresults").show();
		}
	}
	else
		$(document).prop("title", "SamDict");
}

function showQR() {
	if(!qrcode) {
		qrcode = new QRCode(document.getElementById("qrcode"), {
			text: document.location.href,
			width: 150,
			height: 150,
			colorDark: "#502d17",
			colorLight: "#ddcfb4"
		});
	}
	else {
		qrcode.makeCode(document.location.href);
	}

	$("#logo").hide();
	$("#qrcode").css("display", "inline-block");
}

function hideQR() {
	$("#qrcode").hide();
	$("#logo").show();
	qrcode.clear();
}


let conjugations;

async function loadConjugations() {
	const response = await fetch("data/conjugations.tsv");
	if(!response.ok)
		throw new Error("Conjugation data unavailable");
	const verbs = new Map();
	for(const line of (await response.text()).trim().split(/\r?\n/)) {
		const [stem, infinitive, present, preterite, future, conditional, participle] = line.split("\t");
		verbs.set(stem, { infinitive, forms: [present, preterite, future, conditional], participle });
	}
	return verbs;
}

// SPT capitalizes the stressed vowel. Compare through that vowel so
// spelling changes after it don't matter. Skip unmarked or alternate readings.
function stressedPrefix(spt) {
	if(!/^[^A-ZÖË<\s/]*[AEIOUYÖË][^A-ZÖË<\s/]*$/.test(spt))
		return null;
	return spt.match(/^.*[AEIOUYÖË]/)[0];
}

function pastActiveEnding(stem, first, transcribe) {
	const fallback = first.endsWith("m") || stem.endsWith("e") ? "vs" : "us";
	if(!transcribe)
		return fallback;

	const stress = stressedPrefix(transcribe(stem).spt);
	if(!stress)
		return fallback;
	const us = transcribe(stem + "us");
	const vs = transcribe(stem + "vs");
	const keepsUs = stressedPrefix(us.spt) === stress;
	const keepsVs = stressedPrefix(vs.spt) === stress;
	if(keepsUs === keepsVs)
		return fallback;
	if(keepsUs)
		return "us";

	// Avoid introducing four final consonants or a stop/fricative + vs.
	// A liquid before vs (as in admahelvs) can still preserve stress.
	const ipa = vs.ipa.replace(/<[^>]+>|[ːʷ\p{M}]/gu, "");
	if(/[^aeiouɐɛəɪɔʊøœy]{2}vs$|[ptkbdgɡfszʃʒxvθð]vs$/u.test(ipa))
		return "us";
	return "vs";
}

function activeParticiples(headword, present, transcribe) {
	// The irregular verbs have regular participles based on their dictionary stems.
	if(["es", "hab", "woid"].includes(headword))
		return { present: headword + "end", past: headword + "us" };

	// The plural preserves the present stem (e.g. pressem -> preme(nt))
	// and indicates whether the linking e belongs before -nd.
	const [first, , , , , plural] = present.split(/,\s*/);
	const stem = plural.replace(/e\(nt\)|nt$/, "");
	const presentActive = plural.replace(/\(nt\)|nt$/, "nd");

	const pastEnding = pastActiveEnding(stem, first, transcribe);
	return { present: presentActive, past: stem + pastEnding };
}

async function showConjugations(word, engine) {
	const panel = document.getElementById("conjugations");
	panel.hidden = true;
	panel.open = false;
	const key = word.toLowerCase();
	if(!/^[a-z]+$/.test(key))
		return;
	try {
		conjugations ??= loadConjugations();
		const [verbs, pronunciation] = await Promise.all([conjugations, engine.catch(() => null)]);
		const verb = verbs.get(key);
		if(!verb || $("#word_title").text() !== word)
			return;

		$("#infinitive").text(verb.infinitive);
		const active = activeParticiples(key, verb.forms[0], pronunciation?.transcribe);
		$("#present_active").text(active.present);
		$("#past_active").text(active.past);
		$("#past_passive").text(verb.participle);
		const tense = document.getElementById("tense");
		tense.selectedIndex = 0;
		function renderForms() {
			// Each source list gives three singular forms, then three plural.
			const forms = verb.forms[tense.selectedIndex].split(/,\s*/);
			panel.querySelectorAll("tbody tr").forEach((row, person) => {
				row.cells[1].textContent = forms[person];
				row.cells[2].textContent = forms[person + 3];
			});
		}
		tense.onchange = renderForms;
		renderForms();
		panel.hidden = false;
	} catch(error) {
		conjugations = undefined;
		console.error(error);
	}
}

async function showWord(details, word) {
	$("#word_title").text(word);
	$("#ipa, #spt").text("…");
	const engine = import("./pronunciation.js");
	showConjugations(word, engine);
	details.showModal();
	try {
		const { transcribe } = await engine;
		if(!details.open || $("#word_title").text() !== word)
			return;
		const { ipa, spt } = transcribe(word);
		// Only the local engine's formatting tags reach these fields.
		$("#ipa").html(ipa || "Unavailable");
		$("#spt").html(spt || "Unavailable");
	} catch(error) {
		if($("#word_title").text() === word)
			$("#ipa, #spt").text("Unavailable");
		console.error(error);
	}
}
