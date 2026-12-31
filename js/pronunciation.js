// Adapted from https://hmslima.com.br/apps/SambahsaAPP/resources/js/sambahsa_pronunciator.js
// Copyright (c) Henrique Matheus da Silva Lima. MIT license, see ../LICENSE.
// SamDict returns both transcriptions without logging or writing to the page.
/*********************************************************************
**********************************************************************
*** Author: Henrique Matheus da Silva Lima ***************************
*** License: MIT *****************************************************
*** Version: 2.01 ****************************************************
**********************************************************************
*********************************************************************/

// Verifies if the give character is a vowel
function is_it_vowel (character) {
	if (character == 'a' || character == 'ɐ' || character == 'e' || character == 'i' || character == 'o' || character == 'u' || character == 'ů' || character == 'w' || character == 'y' || character == 'ä' || character == 'ɛ' || character == 'ë' || character == 'ə' || character == 'ö' || character == 'ø' || character == 'ü') {
		return true;
	}
	else {
		return false;
	}
}

// Verifies if the give character is a vowel (this one does not consider "w" and "y" as vowels)
function is_it_vowel_without_wy (character) {
	if (character == 'a' || character == 'e' || character == 'i' || character == 'o' || character == 'u') {
		return true;
	}
	else {
		return false;
	}
}

// Verifies if the give character is a consonant
function is_it_consonant (character) {
	if (character == 'b' || character == 'c' || character == 'ç' || character == 'ʃ' || character == 'd' || character == 'f' || character == 'g' || character == 'h' || character == 'j' || character == 'ʒ' || character == 'k' || character == 'l' || character == 'm' || character == 'n' || character == 'ŋ' || character == 'p' || character == 'q' || character == 'r' || character == 'ř' || character == 'ʀ' || character == 'ʁ' || character == 'ɺ' || character == 's' || character == 't' || character == 'ŧ' || character == '§' || character == 'θ' || character == 'v' || character == 'x' || character == 'z') {
		return true;
	}
	else {
		return false;
	}
}

function is_there_more_than_one_vowel (input)
{
	var word_length = input.length;
	var word = input.split("");
	var vowel = 0;

	for (var count = 0; count < word_length ; count++) {
		if (word[count] == 'a' && (word[count + 1] == 'e' || word[count + 1] == 'y' || word[count + 1] == 'i' || word[count + 1] == 'u'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'a') vowel++;
		else if (word[count] == 'e' && (word[count + 1] == 'u' || word[count + 1] == 'i' || word[count + 1] == 'y'))
		{
			vowel++;
			count++;
		}
		// eau
		else if (word[count] == 'e' && word[count + 1] == 'a' && word[count + 2] == 'u')
		{
			vowel++;
			count++;
			count++;
		}
		else if (word[count] == 'e') vowel++;
		else if (word[count] == 'i' && word[count + 1] == 'e' && word[count + 2] == 'a' && word[count + 3] == 'u') vowel++;
		else if (word[count] == 'i' && word[count + 1] == 'e' && word[count + 2] === undefined)
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'i' && word[count + 1] == 'e' && is_it_consonant(word[count + 2]))
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'i' && word[count + 1] == 'u')
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'i') vowel++;
		else if (word[count] == 'o' && (word[count + 1] == 'e' || word[count + 1] == 'y' || word[count + 1] == 'i' || word[count + 1] == 'u'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'o') vowel++;
		else if (word[count - 1] == 'q' && word[count] == 'u')
		{
			// It's a semivowel or it's not even pronounced, do nothing
		}
		else if (word[count] == 'u' && (word[count + 1] == 'e' || word[count + 1] == 'y'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'u' && word[count + 1] == 'i')
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'u') vowel++;
		else if ((word[count] == 'y') && (is_it_vowel (word[count - 1]) || is_it_vowel (word[count + 1])))
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'y') vowel++;
		else if ((word[count] == 'w') && (word[count - 1] == 'i' && is_it_vowel (word[count - 2]))) vowel++; // in situations like "meiwrnt", the "w" has sound of {u}
		else if ((word[count] == 'w') && (is_it_vowel (word[count - 1]) || is_it_vowel (word[count + 1])))
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'w') vowel++;
	}
	if (vowel > 1) return true;
	else return false;
}

function is_there_more_than_one_vowel_ignoring_last_e (input)
{
	var word_length = input.length;
	var word = input.split("");
	var vowel = 0;

	for (var count = 0; count < word_length ; count++) {
		if (word[count] == 'a' && (word[count + 1] == 'e' || word[count + 1] == 'y' || word[count + 1] == 'i' || word[count + 1] == 'u'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'a') vowel++;
		else if (word[count] == 'e' && (word[count + 1] == 'u' || word[count + 1] == 'i' || word[count + 1] == 'y'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'e' && word[count + 1] == 'a' && word[count + 2] == 'u')
		{
			vowel++;
			count++;
			count++;
		}
		else if (word[count] == 'e' && word[count + 1] === undefined)
		{
			// we0 || ye0 || gne0
			if (word[count - 1] == 'w' || word[count - 1] == 'y' || (word[count - 2] == 'g' && word[count - 1] == 'n')) {
				vowel++;
			}
			// Cle0 (it's complicated for many people make a pronunciation ignoring this "e")
			else if ((is_it_consonant(word[count - 2]) && word[count - 2] != 'l') && word[count - 1] == 'l') {
				vowel++;
			}
			else {
				// IGNORE!!!!
			}
		}
		// -e(s/t)0
		else if (word[count] == 'e' && (word[count + 1] == 's' || word[count + 1] == 't') && word[count + 2] === undefined)
		{
			// (y/i/w/c/s/gn)e(s/t)0
			if (word[count - 1] == 'y' || word[count - 1] == 'i' || word[count - 1] == 'w' || word[count - 1] == 'c' || word[count - 1] == 's' || (word[count - 2] == 'g' && word[count - 1] == 'n'))
			{
				// In this case the "e" appears; as a {ë}, but it still is a vowel
				vowel++;
			}
			// -Ces
			else if (word[count + 1] == 's' && (word[count - 1] == 'c' || word[count - 1] == 's' || word[count - 1] == 'z' || word[count - 1] == 'g' || word[count - 1] == 'j' || word[count - 1] == 'x' || (is_it_consonant(word[count - 2]) && word[count - 2] != 'r' && word[count - 1] == 'r') || word[count - 1] == 'w' || word[count - 1] == 'y' || (word[count - 3] == 's' && word[count - 2] == 'c' && word[count - 1] == 'h') || (word[count - 2] == 't' && word[count - 1] == 'h') || (word[count - 2] == 'q' && word[count - 1] == 'u') || (!(is_it_vowel(word[count - 3]) && word[count - 2] == 'h') && is_it_consonant(word[count - 2]) && (word[count - 2] != 'l' && word[count - 2] != 'r') && (word[count - 1] == 'l' || (word[count - 2] != 'm' && word[count - 1] == 'm') || (word[count - 2] != 'n' && word[count - 1] == 'n'))) || (word[count - 2] == 'g' && word[count - 1] == 'n') || (word[count - 2] == 'c' && word[count - 1] == 'h') || (word[count - 2] == 's' && word[count - 1] == 'h') || (is_it_vowel(word[count - 3]) && word[count - 2] == 'm' && word[count - 1] == 'n') || (word[count - 2] == 'z' && word[count - 1] == 'n') || (is_it_consonant(word[count - 3]) && is_it_consonant(word[count - 2]) && is_it_consonant(word[count - 1])) || ((word[count - 2] == 's' || word[count - 2] == 'x') && word[count - 1] == 't')))
			{
				// In this case the "e" appears; as a {ë}, but it still is a vowel
				vowel++;
			}
			// -Cet
			else if (word[count + 1] == 't' && (word[count - 1] == 'c' || word[count - 1] == 'z' || word[count - 1] == 'g' || (word[count - 2] == 'g' && word[count - 1] == 'n') || word[count - 1] == 'd' || word[count - 1] == 't' || (word[count - 2] == 'd' && word[count - 1] == 'p') || (is_it_consonant(word[count - 2]) && word[count - 2] != 'r' && word[count - 1] == 'r') || word[count - 1] == 'w' || word[count - 1] == 'y' || (word[count - 2] == 'q' && word[count - 1] == 'u') || (!(is_it_vowel(word[count - 3]) && word[count - 2] == 'h') && is_it_consonant(word[count - 2]) && (word[count - 2] != 'l' && word[count - 2] != 'r') && (word[count - 1] == 'l' || (word[count - 2] != 'm' && word[count - 1] == 'm') || (word[count - 2] != 'n' && word[count - 1] == 'n'))) || (word[count - 2] == 'g' && word[count - 1] == 'n') || (word[count - 3] != 's' && word[count - 2] == 'c' && word[count - 1] == 'h') || (is_it_vowel(word[count - 3]) && word[count - 2] == 'm' && word[count - 1] == 'n') || (word[count - 2] == 'z' && word[count - 1] == 'n') || (is_it_consonant(word[count - 3]) && is_it_consonant(word[count - 2]) && is_it_consonant(word[count - 1]))))
			{
				// In this case the "e" appears; as a {ë}, but it still is a vowel
				vowel++;
			}
			else
			{
				// IGNORE!!!!
			}

		}
		else if (word[count] == 'e') vowel++;
		else if (word[count] == 'i' && word[count + 1] == 'e' && word[count + 2] == 'a' && word[count + 3] == 'u') vowel++;
		else if (word[count] == 'i' && word[count + 1] == 'e' && word[count + 2] === undefined)
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'i' && word[count + 1] == 'e' && is_it_consonant(word[count + 2]))
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'i' && word[count + 1] == 'u')
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'i') vowel++;
		else if (word[count] == 'o' && (word[count + 1] == 'e' || word[count + 1] == 'y' || word[count + 1] == 'i' || word[count + 1] == 'u'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'o') vowel++;
		else if (word[count - 1] == 'q' && word[count] == 'u')
		{
			// It's a semivowel or it's not even pronounced, do nothing
		}
		else if (word[count] == 'u' && (word[count + 1] == 'e' || word[count + 1] == 'y'))
		{
			vowel++;
			count++;
		}
		else if (word[count] == 'u' && word[count + 1] == 'i')
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'u') vowel++;
		else if ((word[count] == 'y') && (is_it_vowel (word[count - 1]) || is_it_vowel (word[count + 1])))
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'y') vowel++;
		else if ((word[count] == 'w') && (word[count - 1] == 'i' && is_it_vowel (word[count - 2]))) vowel++; // in situations like "meiwrnt", the "w" has sound of {u}
		else if ((word[count] == 'w') && (is_it_vowel (word[count - 1]) || is_it_vowel (word[count + 1])))
		{
			// It's a semivowel, do nothing
		}
		else if (word[count] == 'w') vowel++;
	}
	if (vowel > 1) {
		return true;
	}
	else {
		return false;
	}
}

function pronunciator(word) {
	var spt_word_length = 0; // We may use this variable in the correction phase
	var ipa_word_length = 0; // We may use this variable in the correction phase

	var is_there_an_au = false; // It's for correcting "au" words whose "a" must be marked, like in "au" and "daunet"
	var is_there_bizarre_u = false; // For switching "ů" for "u". The letter "w", in some situations, is transcribed as {u}. The problem is that, when in the correction phase, this letter {u} may be stressed, so I created some strategies to prevent it, that was use the letter {ů} instead and later replacing it to {u}
	var is_there_bizarre_r = false; // For switching "ř" for "r". It's because it's impossible to say if the {r} is a [ʀ] or [ʁ], so I may need use it in future
	var is_there_bizarre_t = false; // For switching "ŧʃ" for "t͡ʃ". It's because I was getting a bug with the IPA transcriptions of -ich and

	var word_length = word.length;
	var raw_word = word.split("");


	var stress = false;

	var spt_word = "";
	var ipa_word = "";

	for (var count = 0; count < word_length ; count++) {

		/***************************************************************
		****************************************************************
		******* A
		****************************************************************
		***************************************************************/

		if (raw_word[count] == 'a') {
			//aCV(s0/0)
			if (is_it_consonant (raw_word[count + 1]) && is_it_vowel (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			//aCCV(s0/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			//aCCCV(s0/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			//aCCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			// aC=C(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			// ack(0/s0)
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			// ah(0/s0)
			else if (raw_word[count + 1] == 'h' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A:';}
				else {spt_word += 'a:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>ː';}
				else {ipa_word += 'aː';}
				stress = true;
				count++; // For jumping the "h"
			}
			// ahC...
			else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
				spt_word += 'a:';
				ipa_word += 'aː';
				count++; // For jumping the "h"
			}
			// a(e/y)(0/s0)
			else if ((raw_word[count + 1] == 'e' || raw_word[count + 1] == 'y') && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ay';}
				else {spt_word += 'ay';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>ɪ̯';}
				else {ipa_word += 'aɪ̯';}
				stress = true;
				count++; // For jumping the "e"/"y"
			}
			// a(e/y)C
			else if ((raw_word[count + 1] == 'e' || raw_word[count + 1] == 'y') && (is_it_consonant (raw_word[count + 2]) && !(raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				spt_word += 'ay';
				ipa_word += 'aɪ̯';
				count++; // For jumping the "e"/"y"
			}
			// a(e/y)V...
			else if ((raw_word[count + 1] == 'e' || raw_word[count + 1] == 'y') && (is_it_vowel (raw_word[count + 2]))) {
				spt_word += 'ay';
				ipa_word += 'aɪ̯';
				count++; // For jumping the "e"/"y"
			}
			// aC(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && raw_word[count + 1] != 's' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'A';}
				else {spt_word += 'a';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>a</u></strong>';}
				else {ipa_word += 'a';}
				stress = true;
			}
			//ai(s0/0)
			else if ((raw_word[count + 1] == 'i') && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // For jumping the "i"
			}
			//aiCV(s0/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // For jumping the "i"
			}
			//aiCCV(s0/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // For jumping the "i"
			}
			//aiCCCV(s0/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // For jumping the "i"
			}
			//aiCCCCV(s0/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_consonant (raw_word[count + 5]) && is_it_vowel (raw_word[count + 6]) && (raw_word[count + 7] === undefined || (raw_word[count + 7] == 's' && raw_word[count + 8] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // For jumping the "i"
			}
			// aiC=C(0/s0)
			else if (raw_word[count + 1] == 'i' && is_it_consonant(raw_word[count + 2]) && (raw_word[count + 2] == raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // // For jumping the "i"
			}
			// aick(0/s0)
			else if (raw_word[count + 1] == 'i' && raw_word[count + 2] == 'c' && raw_word[count + 3] == 'k' && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä';}
				else {spt_word += 'ä';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>';}
				else {ipa_word += 'ɛ';}
				stress = true;
				count++; // // For jumping the "i"
			}
			//aih(0/s0)
			else if (raw_word[count + 1] == 'i' && raw_word[count + 2] == 'h' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ä:';}
				else {spt_word += 'ä:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ɛ</u></strong>ː';}
				else {ipa_word += 'ɛː';}
				stress = true;
				count++; // For jumping the "i"
				count++; // For jumping the "h"
			}
			//aihC...
			else if (raw_word[count + 1] == 'i' && raw_word[count + 2] == 'h' && is_it_consonant (raw_word[count + 3])) {
				spt_word += 'ä:';
				ipa_word += 'ɛː';
				count++; // For jumping the "i"
				count++; // For jumping the "h"
			}
			//ai
			else if (raw_word[count + 1] == 'i') {
				spt_word += 'ä';
				ipa_word += 'ɛ';
				count++; // For jumping the "i"
			}
			//auCV(s0/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				spt_word += 'Ao';
				ipa_word += '<strong><u>a</u></strong>ʊ̯';
				stress = true;
				count++; // For jumping the "u"
			}
			//auCCV(s/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				spt_word += 'Ao';
				ipa_word += '<strong><u>a</u></strong>ʊ̯';
				stress = true;
				count++; // For jumping the "u"
			}
			//auCCCV(s/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				spt_word += 'Ao';
				ipa_word += '<strong><u>a</u></strong>ʊ̯';
				stress = true;
				count++; // For jumping the "u"
			}
			//auCCCCV(s/0)
			else if ((raw_word[count + 1] == 'i') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_consonant (raw_word[count + 5]) && is_it_vowel (raw_word[count + 6]) && (raw_word[count + 7] === undefined || (raw_word[count + 7] == 's' && raw_word[count + 8] === undefined))) {
				spt_word += 'Ao';
				ipa_word += '<strong><u>a</u></strong>ʊ̯';
				stress = true;
				count++; // For jumping the "u"
			}
			// auC=C(0/s0)
			else if (raw_word[count + 1] == 'u' && is_it_consonant(raw_word[count + 2]) && (raw_word[count + 2] == raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				spt_word += 'Ao';
				ipa_word += '<strong><u>a</u></strong>ʊ̯';
				stress = true;
				count++; // // For jumping the "u"
			}
			// auck(0/s0)
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'c' && raw_word[count + 3] == 'k' && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				spt_word += 'Ao';
				ipa_word += '<strong><u>a</u></strong>ʊ̯';
				stress = true;
				count++; // // For jumping the "u"
			}
			//auh(0/s0)
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'h' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				spt_word += 'A:o';
				ipa_word += '<strong><u>a</u></strong>ːʊ̯';
				stress = true;
				count++; // For jumping the "u"
				count++; // For jumping the "h"
			}
			//auhC...
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'h' && is_it_consonant (raw_word[count + 3])) {
				spt_word += 'a:o';
				ipa_word += 'aːʊ̯';
				count++; // For jumping the "u"
				count++; // For jumping the "h"
				is_there_an_au = true;
			}
			//au
			else if (raw_word[count + 1] == 'u') {
				spt_word += 'ao';
				ipa_word += 'aʊ̯';
				count++; // For jumping the "i"
				is_there_an_au = true;
			}
			else {
				spt_word += 'a';

				if (count == 0) {ipa_word += 'a';} // This letter "a" is the first letter of the word
				else { // This letter "a" is NOT the first letter of the word
					if (!is_there_more_than_one_vowel_ignoring_last_e (word)) {
						ipa_word += 'a';
					}
					else if (raw_word[count - 1] == 'y' || raw_word[count - 1] == 'w' || raw_word[count - 1] == 'i' || raw_word[count - 1] == 'u') {
						ipa_word += 'a';
					}
					else {
						ipa_word += 'ɐ';
					}
				}
			}
		}
		/***************************************************************
		****************************************************************
		******* E
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'e') {
			//eCV(s/0)
			if (is_it_consonant (raw_word[count + 1]) && is_it_vowel_without_wy (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			//eCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_vowel_without_wy (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			//eCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel_without_wy (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			//eCCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel_without_wy (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			// eC=C(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			// e[C=C]C0 . for words like "succeddt"
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && is_it_consonant(raw_word[count + 3]) && raw_word[count + 4] === undefined) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
				count++; // For jumping the following consonant
			}
			// eck(0/s0)
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			// eckC0
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && is_it_consonant(raw_word[count + 3]) && raw_word[count + 4] === undefined) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			// ieC(s/0)
			else if (raw_word[count - 1] == 'i' && is_it_consonant (raw_word[count + 1]) && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			// ieCC(s/0)
			else if (raw_word[count - 1] == 'i' && is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E';}
				else {spt_word += 'e';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>';}
				else {ipa_word += 'e';}
				stress = true;
			}
			// eh(0/s0)
			else if (raw_word[count + 1] == 'h' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'E:';}
				else {spt_word += 'e:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>ː';}
				else {ipa_word += 'eː';}
				stress = true;
				count++; // For jumping the "h"
			}
			// ehC...
			else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
				spt_word += 'e:';
				ipa_word += 'eː';
				count++; // For jumping the "h"
			}
			// oCel(0/s0)
			else if (raw_word[count - 2] == 'o' && is_it_consonant (raw_word[count - 1]) && raw_word[count + 1] == 'l' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				spt_word += 'E';
				ipa_word += '<strong><u>e</u></strong>';
				stress = true;
			}
			// ea(0/s0)
			else if (raw_word[count + 1] == 'a' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ea';}
				else {spt_word += 'ea';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>e</u></strong>ɐ';}
				else {ipa_word += 'eɐ';}
				stress = true;
				count++; // For jumping the "a"
			}
			// eaC
			else if (raw_word[count + 1] == 'a' && (is_it_consonant (raw_word[count + 2]) && !(raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				spt_word += 'ëa';
				ipa_word += 'əa';
				count++; // For jumping the "a"
			}
			// ee(0/s0)
			else if (raw_word[count + 1] == 'e' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				spt_word += 'Eë';
				ipa_word += '<strong><u>e</u></strong>ə';
				stress = true;
				count++; // For jumping the "e"
			}
			// eeC
			else if (raw_word[count + 1] == 'e' && (is_it_consonant (raw_word[count + 2]) && !(raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				// eeC0
				if (raw_word[count + 3] === undefined) {
					spt_word += 'Eë';
					ipa_word += '<strong><u>e</u></strong>ə';
					stress = true;
				}
				// eeCC0
				else if (is_it_consonant (raw_word[count + 3]) && raw_word[count + 4] === undefined) {
					spt_word += 'Eë';
					ipa_word += '<strong><u>e</u></strong>ə';
					stress = true;
				}
				// eeCCC0
				else if (is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && raw_word[count + 5] === undefined) {
					spt_word += 'Eë';
					ipa_word += '<strong><u>e</u></strong>ə';
					stress = true;
				}
				else {
					spt_word += 'eë';
					ipa_word += 'eə';
				}
				count++; // For jumping the "e"
			}
			//eu(s)0
			else if ((raw_word[count + 1] == 'u') && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // For jumping the "u"
			}
			//euC0
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && raw_word[count + 3] === undefined) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // For jumping the "u"
			}
			//euCV(s0/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // For jumping the "u"
			}
			//euCCV(s/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // For jumping the "u"
			}
			//euCCCV(s/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // For jumping the "u"
			}
			//euCCCCV(s/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_consonant (raw_word[count + 5]) && is_it_vowel (raw_word[count + 6]) && (raw_word[count + 7] === undefined || (raw_word[count + 7] == 's' && raw_word[count + 8] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // For jumping the "u"
			}
			// euC=C(0/s0)
			else if (raw_word[count + 1] == 'u' && is_it_consonant(raw_word[count + 2]) && (raw_word[count + 2] == raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // // For jumping the "u"
			}
			// euck(0/s0)
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'c' && raw_word[count + 3] == 'k' && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'ö';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>';}
				else {ipa_word += 'ø';}
				stress = true;
				count++; // // For jumping the "u"
			}
			// euh(0/s0)
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'h' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö:';}
				else {spt_word += 'ö:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>ø</u></strong>ː';}
				else {ipa_word += 'øː';}
				stress = true;
				count++; // For jumping the "u"
				count++; // For jumping the "h"
			}
			// euhC...
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'h' && is_it_consonant (raw_word[count + 3])) {
				spt_word += 'ö:';
				ipa_word += 'øː';
				count++; // For jumping the "u"
				count++; // For jumping the "h"
			}
			// eu
			else if (raw_word[count + 1] == 'u') {
				spt_word += 'ö';
				ipa_word += 'ø';
				count++; // For jumping the "u"
			}
			// eih
			else if (raw_word[count + 1] == 'i' && raw_word[count + 2] == 'h') {
				// eih0
				if (is_there_more_than_one_vowel_ignoring_last_e (word) && raw_word[count + 3] === undefined){
					spt_word += 'E:y';
					ipa_word += '<strong><u>e</u></strong>ːɪ̯';
					stress = true;
				}
				else{
					spt_word += 'e:y';
					ipa_word += 'eːɪ̯';
				}
				count++; // For jumping the "i"
				count++; // For jumping the "h"
			}
			// ei
			else if (raw_word[count + 1] == 'i') {
				spt_word += 'ey';
				ipa_word += 'eɪ̯';
				count++; // For jumping the "i"
			}
			// eau
			else if (raw_word[count + 1] == 'a' && raw_word[count + 2] == 'u') {
				// It is at the end of the word
				if (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined)) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O:';}
					else {spt_word += 'o:';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>ː';}
					else {ipa_word += 'oː';}
					stress = true;
				}
				else {
					spt_word += 'o:';
					ipa_word += 'oː';
				}
				count++; // For jumping the "a"
				count++; // For jumping the "u"

			}
			// Cye0
			else if (is_it_consonant (raw_word[count - 2]) && raw_word[count - 1] == 'y' && raw_word[count + 1] === undefined) {
				if (raw_word[count - 3] === undefined) {
					spt_word += 'e';
					ipa_word += 'e';
				}
				else {
					spt_word += 'ë';
					ipa_word += 'ə';
				}
			}
			// Cwe0
			else if (is_it_consonant (raw_word[count - 2]) && raw_word[count - 1] == 'w' && raw_word[count + 1] === undefined) {
				if (raw_word[count - 3] === undefined) {
					spt_word += 'e';
					ipa_word += 'e';
				}
				else {
					spt_word += 'ë';
					ipa_word += 'ə';
				}
			}
			// The "e" is the first letter of the word
			else if (count == 0) {
				spt_word += 'e';
				ipa_word += 'e';
			}
			// The "e" the last letter of the word, but it is preceded by an "l"
			else if (is_there_more_than_one_vowel_ignoring_last_e (word) && (is_it_consonant(word[count - 2]) && word[count - 2] != 'l') && count == (word_length - 1) && raw_word[count - 1] == 'l') {
				spt_word += 'ë';
				ipa_word += 'ə';
			}
			// The "e" the last letter of the word, does not appears and there is more other vowel
			else if (is_there_more_than_one_vowel (word) && count == (word_length - 1) && !(raw_word[count - 2] == 'g' && raw_word[count - 1] == 'n')) {
				// Do nothing
			}
			// there is no more other vowel
			else if (!is_there_more_than_one_vowel (word)) {
				spt_word += 'e';
				ipa_word += 'e';
			}
			// -CeC(s)0
			else if (is_it_consonant(raw_word[count - 1]) && is_it_consonant(raw_word[count + 1]) && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {

				// Visible -Ces
				if (raw_word[count + 1] == 's' && (raw_word[count - 1] == 'c' || raw_word[count - 1] == 's' || raw_word[count - 1] == 'z' || raw_word[count - 1] == 'g' || raw_word[count - 1] == 'j' || raw_word[count - 1] == 'x' || (is_it_consonant(raw_word[count - 2]) && raw_word[count - 2] != 'r' && raw_word[count - 1] == 'r') || raw_word[count - 1] == 'w' || raw_word[count - 1] == 'y' || (raw_word[count - 3] == 's' && raw_word[count - 2] == 'c' && raw_word[count - 1] == 'h') || (raw_word[count - 2] == 't' && raw_word[count - 1] == 'h') || (raw_word[count - 2] == 'q' && raw_word[count - 1] == 'u') || (!(is_it_vowel(raw_word[count - 3]) && raw_word[count - 2] == 'h') && is_it_consonant(raw_word[count - 2]) && (raw_word[count - 2] != 'l' && raw_word[count - 2] != 'r') && (raw_word[count - 1] == 'l' || (raw_word[count - 2] != 'm' && raw_word[count - 1] == 'm') || (raw_word[count - 2] != 'n' && raw_word[count - 1] == 'n'))) || (raw_word[count - 2] == 'g' && raw_word[count - 1] == 'n') || (raw_word[count - 2] == 'c' && raw_word[count - 1] == 'h') || (raw_word[count - 2] == 's' && raw_word[count - 1] == 'h') || (is_it_vowel(raw_word[count - 3]) && raw_word[count - 2] == 'm' && raw_word[count - 1] == 'n') || (raw_word[count - 2] == 'z' && raw_word[count - 1] == 'n') || (is_it_consonant(raw_word[count - 3]) && is_it_consonant(raw_word[count - 2]) && is_it_consonant(raw_word[count - 1])) || ((raw_word[count - 2] == 's' || raw_word[count - 2] == 'x') && raw_word[count - 1] == 't'))) {
					spt_word += 'ë';
					ipa_word += 'ə';
				}
				// Visible -Cet
				else if (raw_word[count + 1] == 't' && (raw_word[count - 1] == 'c' || raw_word[count - 1] == 'z' || raw_word[count - 1] == 'g' || (raw_word[count - 2] == 'g' && raw_word[count - 1] == 'n') || raw_word[count - 1] == 'd' || raw_word[count - 1] == 't' || (raw_word[count - 2] == 'd' && raw_word[count - 1] == 'p') || (is_it_consonant(raw_word[count - 2]) && raw_word[count - 2] != 'r' && raw_word[count - 1] == 'r') || raw_word[count - 1] == 'w' || raw_word[count - 1] == 'y' || (raw_word[count - 2] == 'q' && raw_word[count - 1] == 'u') || (!(is_it_vowel(raw_word[count - 3]) && raw_word[count - 2] == 'h') && is_it_consonant(raw_word[count - 2]) && (raw_word[count - 2] != 'l' && raw_word[count - 2] != 'r') && (raw_word[count - 1] == 'l' || (raw_word[count - 2] != 'm' && raw_word[count - 1] == 'm') || (raw_word[count - 2] != 'n' && raw_word[count - 1] == 'n'))) || (raw_word[count - 2] == 'g' && raw_word[count - 1] == 'n') || (raw_word[count - 3] != 's' && raw_word[count - 2] == 'c' && raw_word[count - 1] == 'h') || (is_it_vowel(raw_word[count - 3]) && raw_word[count - 2] == 'm' && raw_word[count - 1] == 'n') || (raw_word[count - 2] == 'z' && raw_word[count - 1] == 'n') || (is_it_consonant(raw_word[count - 3]) && is_it_consonant(raw_word[count - 2]) && is_it_consonant(raw_word[count - 1])))) {
					spt_word += 'ë';
					ipa_word += 'ə';
				}
				// INvisible_CeC
				else if (raw_word[count + 1] == 's' || raw_word[count + 1] == 't') {
					// Do nothing
				}
				// visible_CeC
				else {
					spt_word += 'ë';
					ipa_word += 'ə';
				}
			}
			// -eC(s)0
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 1] != raw_word[count + 2] && raw_word[count + 3] === undefined))) {
				spt_word += 'ë';
				ipa_word += 'ə';
			}
			// -eCC(s)0
			else if (is_it_consonant(raw_word[count + 1]) && is_it_consonant(raw_word[count + 2]) && raw_word[count + 1] != raw_word[count + 2] && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				spt_word += 'ë';
				ipa_word += 'ə';
			}
			// (w/y/i)e
			else if (raw_word[count - 1] == 'w' || raw_word[count - 1] == 'y' || raw_word[count - 1] == 'i') {
				spt_word += 'e';
				ipa_word += 'e';
			}
			// eCet(s)0 (invisible last e)
			else if (is_it_consonant(raw_word[count + 1]) && raw_word[count + 2] == 'e' && raw_word[count + 3] == 't' && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined)) && !(raw_word[count + 1] == 'c' || raw_word[count + 1] == 'z' || raw_word[count + 1] == 'g' || raw_word[count + 1] == 'n' || raw_word[count + 1] == 'd' || raw_word[count + 1] == 't' || raw_word[count + 1] == 'w' || raw_word[count + 1] == 'y')) {
				spt_word += 'e';
				ipa_word += 'e';
			}
			// eCCet(s)0 (invisible last e)
			else if (is_it_consonant(raw_word[count + 1]) && (is_it_consonant(raw_word[count + 2]) || (raw_word[count + 1] == 'q' && raw_word[count + 2] == 'u')) && raw_word[count + 3] == 'e' && raw_word[count + 4] == 't' && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined)) && !((is_it_consonant(raw_word[count + 1]) && raw_word[count + 2] == 'r') || (raw_word[count + 1] == 'q' && raw_word[count + 2] == 'u') || (raw_word[count + 1] == 'g' && raw_word[count + 2] == 'n') || (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'h') || (is_it_vowel(raw_word[count + 1]) && raw_word[count + 2] == 'm' && raw_word[count + 3] == 'n'))) {
				spt_word += 'e';
				ipa_word += 'e';
			}
			// -eC=CV
			else if ((is_it_consonant(raw_word[count + 1]) && is_it_consonant(raw_word[count + 2]) && is_it_vowel(raw_word[count + 3])) && ((raw_word[count + 1] == raw_word[count + 2]) || (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k'))) {
				spt_word += 'e';
				ipa_word += 'e';
			}
			// -eque0
			else if (is_there_more_than_one_vowel_ignoring_last_e (word) && raw_word[count + 1] == 'q' && raw_word[count + 2] == 'u' && raw_word[count + 3] == 'e' && raw_word[count + 4] === undefined) {
				spt_word += 'E';
				ipa_word += '<strong><u>e</u></strong>';
				stress = true;
			}
			// else
			else {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {
					spt_word += 'ë';
					ipa_word += 'ə';
				}
				else
				{
					spt_word += 'e';
					ipa_word += 'e';
				}
			}

		}

		/***************************************************************
		****************************************************************
		******* I
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'i') {
			//iCV(s/0)
			if (is_it_consonant (raw_word[count + 1]) && is_it_vowel (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			//iCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			//iCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			//iCCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// iCeC(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && raw_word[count + 2] == 'e' && is_it_consonant (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined && raw_word[count + 3] != 's'))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// iCCeC(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && raw_word[count + 3] == 'e' && is_it_consonant (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined && raw_word[count + 4] != 's'))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// iCCCeC(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && raw_word[count + 4] == 'e' && is_it_consonant (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined && raw_word[count + 5] != 's'))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// iC=C(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// ick(0/s0)
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			//ih(0/s0)
			else if (raw_word[count + 1] == 'h' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I:';}
				else {spt_word += 'i:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>ː';}
				else {ipa_word += 'iː';}
				stress = true;
				count++; // For jumping the "h"
			}
			//ihC...
			else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
				spt_word += 'i:';
				ipa_word += 'iː';
				count++; // For jumping the "h"
			}
			// in(0/s0)
			else if (raw_word[count + 1] == 'n' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// inC(0/s0)
			else if (raw_word[count + 1] == 'n' && is_it_consonant(raw_word[count + 2]) && raw_word[count + 2] != 'g' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// inCC(0/s0)
			else if (raw_word[count + 1] == 'n' && is_it_consonant(raw_word[count + 2]) && is_it_consonant(raw_word[count + 3]) && raw_word[count + 2] != 'g' && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I';}
				else {spt_word += 'i';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>';}
				else {ipa_word += 'i';}
				stress = true;
			}
			// ie0
			else if (is_there_more_than_one_vowel_ignoring_last_e (word) && raw_word[count + 1] == 'e' && raw_word[count + 2] === undefined ) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'I:';}
				else {spt_word += 'i:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>i</u></strong>ː';}
				else {ipa_word += 'iː';}
				stress = true;
				count++; // For jumping the "e"
			}
			// (0/C)yi...
			/*else if ((is_it_consonant(raw_word[count - 2]) || raw_word[count - 2] === undefined) && raw_word[count - 1] == 'y' && raw_word[count + 1] !== undefined) {
				// Do nothing
			}*/
			// Vi(a/e/o/u)
			else if (!((raw_word[count - 2] == 'q' || raw_word[count - 2] == 'g') && raw_word[count - 1] == 'u') && !(raw_word[count - 1] == 'w' || raw_word[count - 1] == 'y') && is_it_vowel(raw_word[count - 1]) && (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'e' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u')) {
				spt_word += 'y';
				ipa_word += 'ɪ̯';
			}
			// i(a/e/o/u)
			else if (!((raw_word[count - 2] == 'q' || raw_word[count - 2] == 'g') && raw_word[count - 1] == 'u') && (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'e' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u')) {
				spt_word += 'y';
				ipa_word += 'j';
			}
			// -ique0
			else if (is_there_more_than_one_vowel_ignoring_last_e (word) && raw_word[count + 1] == 'q' && raw_word[count + 2] == 'u' && raw_word[count + 3] == 'e' && raw_word[count + 4] === undefined) {
				spt_word += 'I';
				ipa_word += '<strong><u>i</u></strong>';
				stress = true;
			}
			else {
				if (((is_it_consonant (raw_word[count - 2]) && raw_word[count - 2] != 'q') && raw_word[count - 1] == 'u' && raw_word[count + 1] === undefined ) || ((is_it_consonant (raw_word[count - 2]) && raw_word[count - 2] != 'q') && raw_word[count - 1] == 'u' && raw_word[count + 1] == 's' && raw_word[count + 2] === undefined)) {
					spt_word += 'I';
					ipa_word += '<strong><u>i</u></strong>';
					stress = true;
				}
				else {
					spt_word += 'i';
					ipa_word += 'i';
				}
			}

		}

		/***************************************************************
		****************************************************************
		******* O
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'o') {
			//oCV(s/0)
			if (is_it_consonant (raw_word[count + 1]) && is_it_vowel (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			//oCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			//oCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			//oCCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			// oC=C(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			// ock(0/s0)
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			//oh(0/s0)
			else if (raw_word[count + 1] == 'h' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O:';}
				else {spt_word += 'o:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>ː';}
				else {ipa_word += 'oː';}
				stress = true;
				count++; // For jumping the "h"
			}
			//ohC...
			else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
				spt_word += 'o:';
				ipa_word += 'oː';
				count++; // For jumping the "h"
			}
			// oC(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && raw_word[count + 1] != 's' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'O';}
				else {spt_word += 'o';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>o</u></strong>';}
				else {ipa_word += 'o';}
				stress = true;
			}
			//ouCV(s0/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U:';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // For jumping the "u"
			}
			//ouCCV(s/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U:';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // For jumping the "u"
			}
			//ouCCCV(s/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U:';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // For jumping the "u"
			}
			//ouCCCCV(s/0)
			else if ((raw_word[count + 1] == 'u') && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_consonant (raw_word[count + 5]) && is_it_vowel (raw_word[count + 6]) && (raw_word[count + 7] === undefined || (raw_word[count + 7] == 's' && raw_word[count + 8] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U:';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // For jumping the "u"
			}
			// ouC=C(0/s0)
			else if (raw_word[count + 1] == 'u' && is_it_consonant(raw_word[count + 2]) && (raw_word[count + 2] == raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U:';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // // For jumping the "u"
			}
			// ouck(0/s0)
			else if (raw_word[count + 1] == 'u' && raw_word[count + 2] == 'c' && raw_word[count + 3] == 'k' && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ö';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // // For jumping the "u"
			}
			// ou
			else if (raw_word[count + 1] == 'u') {
				spt_word += 'u:';
				ipa_word += 'uː';
				count++; // For jumping the "u"
			}
			// o(e/i/y)
			else if (raw_word[count + 1] == 'e' || raw_word[count + 1] == 'i' || raw_word[count + 1] == 'y') {
				spt_word += 'oy';
				ipa_word += 'oɪ̯';
				count++; // For jumping the following vowel
			}
			else {
				spt_word += 'o';
				ipa_word += 'o';
			}
		}

		/***************************************************************
		****************************************************************
		******* U
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'u') {
			// uCe
			if ((is_it_consonant (raw_word[count + 1]) || raw_word[count + 1] == 'w') && (raw_word[count + 2] == 'e')) {
				//ule(s)0
				if (raw_word[count + 1] == 'l' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
					spt_word += 'ü';
					ipa_word += 'y';
				}
				// uCe(s)0
				else if ((raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
					stress = true;
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {
						spt_word += 'Ü';
						ipa_word += '<strong><u>y</u></strong>';
					}
					else {
						spt_word += 'ü';
						ipa_word += 'y';
					}
				}
				// uCeC(s)0
				else if (is_it_consonant (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
					// uCess0
					if (raw_word[count + 3] == 's' && raw_word[count + 4] == 's') {
							spt_word += 'ü';
							ipa_word += 'y';
					}
					else {
						stress = true;
						if (is_there_more_than_one_vowel_ignoring_last_e (word)) {
							spt_word += 'Ü';
							ipa_word += '<strong><u>y</u></strong>';
						}
						else {
							spt_word += 'ü';
							ipa_word += 'y';
						}
					}
				}
				// uCeCC(s)0
				else if (is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && ((raw_word[count + 3] != raw_word[count + 4]) && !(raw_word[count + 3] == 'c' && raw_word[count + 4] == 'k')) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
					stress = true;
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {
						spt_word += 'Ü';
						ipa_word += '<strong><u>y</u></strong>';
					}
					else {
						spt_word += 'ü';
						ipa_word += 'y';
					}
				}
				// uCe...
				else {
					spt_word += 'ü';
					ipa_word += 'y';
				}
			}
			//uCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_vowel (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
				else {spt_word += 'u';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
				else {ipa_word += 'u';}
				stress = true;
			}
			//uCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
				else {spt_word += 'u';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
				else {ipa_word += 'u';}
				stress = true;
			}
			//uCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
				else {spt_word += 'u';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
				else {ipa_word += 'u';}
				stress = true;
			}
			//uCCCCV(s/0)
			else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
				else {spt_word += 'u';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
				else {ipa_word += 'u';}
				stress = true;
			}
			// uC=C(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
				else {spt_word += 'u';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
				else {ipa_word += 'u';}
				stress = true;
			}
			// uck(0/s0)
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
				else {spt_word += 'u';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
				else {ipa_word += 'u';}
				stress = true;
			}
			//uh(0/s0)
			else if (raw_word[count + 1] == 'h' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U:';}
				else {spt_word += 'u:';}
				if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>ː';}
				else {ipa_word += 'uː';}
				stress = true;
				count++; // For jumping the "h"
			}
			//uhC...
			else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
				spt_word += 'u:';
				ipa_word += 'uː';
				count++; // For jumping the "h"
			}
			// uC(0/s0)
			else if (is_it_consonant(raw_word[count + 1]) && raw_word[count + 1] != 's' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				if (raw_word[count + 1] == 'm') {
					// Words like "territorium" are not stressed in the "-(i)um"
					spt_word += 'u';
					ipa_word += 'u';
				}
				else {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'U';}
					else {spt_word += 'u';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>u</u></strong>';}
					else {ipa_word += 'u';}
					stress = true;
				}
			}
			// u(a/o/i)
			else if (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'i') {
				spt_word += 'w';
				if (raw_word[count - 1] == 'g') {
					ipa_word += 'ʷ';
				}
				else {
					ipa_word += 'w';
				}
			}
			// ueu
			else if (raw_word[count - 1] != 'q' && raw_word[count + 1] == 'e' && raw_word[count + 2] == 'u') {
				spt_word += 'ü:';
				ipa_word += 'y';
			}
			// ue
			else if (raw_word[count - 1] != 'q' && raw_word[count + 1] == 'e') {
				if (is_there_more_than_one_vowel_ignoring_last_e (word) && raw_word[count + 1] == 'e' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
					spt_word += 'Ü:';
					ipa_word += '<strong><u>y</u></strong>ː';
					stress = true;
				}
				// ueC(s)0
				else if (is_there_more_than_one_vowel_ignoring_last_e (word) && is_it_consonant(raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
					spt_word += 'Ü:';
					ipa_word += '<strong><u>y</u></strong>ː';
					stress = true;
				}
				// ueCC(s)0
				else if (is_there_more_than_one_vowel_ignoring_last_e (word) && is_it_consonant(raw_word[count + 2]) && is_it_consonant(raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
					spt_word += 'Ü:';
					ipa_word += '<strong><u>y</u></strong>ː';
					stress = true;
				}
				// ueCV(s)0
				else if (is_there_more_than_one_vowel_ignoring_last_e (word) && is_it_consonant(raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
					spt_word += 'Ü:';
					ipa_word += '<strong><u>y</u></strong>ː';
					stress = true;
				}
				// ueCCV(s)0
				else if (is_there_more_than_one_vowel_ignoring_last_e (word) && is_it_consonant(raw_word[count + 2]) && is_it_consonant(raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
					spt_word += 'Ü:';
					ipa_word += '<strong><u>y</u></strong>ː';
					stress = true;
				}
				// ueCCCV(s)0
				else if (is_there_more_than_one_vowel_ignoring_last_e (word) && is_it_consonant(raw_word[count + 2]) && is_it_consonant(raw_word[count + 3]) && is_it_consonant(raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
					spt_word += 'Ü:';
					ipa_word += '<strong><u>y</u></strong>ː';
					stress = true;
				}
				else {
					spt_word += 'üː';
					ipa_word += 'y:';
				}
				count++; // For jumping the "e"
			}
			else {
				spt_word += 'u';
				ipa_word += 'u';
			}

		}

		/***************************************************************
		****************************************************************
		******* W
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'w') {
			// CwC
			if (is_it_consonant (raw_word[count - 1]) && is_it_consonant (raw_word[count + 1])) {
				spt_word += 'ů'; // For programming reasons, I am using "ů" instead "u". It's because words like "mensclyekwrnt" were returning {mënsklyekUrnt} instead {mënsklyEkurnt}
					is_there_bizarre_u = true;
				ipa_word += 'ʊ';
			}
			// (0/C)wV
			else if ((raw_word[count - 1] === undefined || is_it_consonant(raw_word[count - 1])) && is_it_vowel (raw_word[count + 1]) && !(raw_word[count + 1] == 'i' && is_it_vowel(raw_word[count + 2]))) {
				spt_word += 'w';
				if (raw_word[count - 1] == 'k' || raw_word[count - 1] == 'g') {
					ipa_word += 'ʷ';
				}
				else {
					ipa_word += 'w';
				}
			}
			// Vw0
			else if (is_it_vowel (raw_word[count - 1]) && raw_word[count + 1] === undefined) {
				spt_word += 'w';
				ipa_word += 'ʊ̯';
			}
			// VwyV
			else if (is_it_vowel (raw_word[count - 1]) && raw_word[count + 1] == 'y' && is_it_vowel (raw_word[count + 2])) {
				spt_word += 'w';
				ipa_word += 'ʊ̯';
			}
			// VwwV
			else if (is_it_vowel (raw_word[count - 1]) && raw_word[count + 1] == 'w' && is_it_vowel (raw_word[count + 2])) {
				spt_word += 'w';
				ipa_word += 'ʊ̯';
			}
			// VwV
			else if (is_it_vowel (raw_word[count - 1]) && is_it_vowel (raw_word[count + 1])) {
				spt_word += 'w';
				ipa_word += 'w';
			}
			// VwC
			else if (is_it_vowel (raw_word[count - 1]) && is_it_consonant (raw_word[count + 1])) {
				spt_word += 'w';
				ipa_word += 'ʊ̯';
			}
			else {
				spt_word += 'w';
				ipa_word += 'ʊ';
			}

		}

		/***************************************************************
		****************************************************************
		******* Y
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'y') {
			// CyC...
			if (is_it_consonant(raw_word[count - 1]) && is_it_consonant(raw_word[count + 1]) && !(raw_word[count + 1] == 's' && raw_word[count + 2] === undefined)) {
				//yCV(s/0)
				if (is_it_consonant (raw_word[count + 1]) && is_it_vowel (raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü';}
					else {spt_word += 'ü';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>';}
					else {ipa_word += 'y';}
					stress = true;
				}
				//yCCV(s/0)
				else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_vowel (raw_word[count + 3]) && (raw_word[count + 4] === undefined || (raw_word[count + 4] == 's' && raw_word[count + 5] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü';}
					else {spt_word += 'ü';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>';}
					else {ipa_word += 'y';}
					stress = true;
				}
				//yCCCV(s/0)
				else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_vowel (raw_word[count + 4]) && (raw_word[count + 5] === undefined || (raw_word[count + 5] == 's' && raw_word[count + 6] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü';}
					else {spt_word += 'ü';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>';}
					else {ipa_word += 'y';}
					stress = true;
				}
				//yCCCCV(s/0)
				else if (is_it_consonant (raw_word[count + 1]) && is_it_consonant (raw_word[count + 2]) && is_it_consonant (raw_word[count + 3]) && is_it_consonant (raw_word[count + 4]) && is_it_vowel (raw_word[count + 5]) && (raw_word[count + 6] === undefined || (raw_word[count + 6] == 's' && raw_word[count + 7] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü';}
					else {spt_word += 'ü';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>';}
					else {ipa_word += 'y';}
					stress = true;
				}
				// yC=C(0/s0)
				else if (is_it_consonant(raw_word[count + 1]) && (raw_word[count + 1] == raw_word[count + 2]) && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü';}
					else {spt_word += 'ü';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>';}
					else {ipa_word += 'y';}
					stress = true;
				}
				// yck(0/s0)
				else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'k' && (raw_word[count + 3] === undefined || (raw_word[count + 3] == 's' && raw_word[count + 4] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü';}
					else {spt_word += 'ü';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>';}
					else {ipa_word += 'y';}
					stress = true;
				}
				//yh(0/s0)
				else if (raw_word[count + 1] == 'h' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {spt_word += 'Ü:';}
					else {spt_word += 'ü:';}
					if (is_there_more_than_one_vowel_ignoring_last_e (word)) {ipa_word += '<strong><u>y</u></strong>ː';}
					else {ipa_word += 'yː';}
					stress = true;
					count++; // For jumping the "h"
				}
				//yhC...
				else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
					spt_word += 'ü:';
					ipa_word += 'yː';
					count++; // For jumping the "h"
				}
				else {
					spt_word += 'ü';
					ipa_word += 'y';
				}
			}
			// Cy(0/s0)
			else if (is_it_consonant (raw_word[count - 1]) && (raw_word[count + 1] === undefined || (raw_word[count + 1] == 's' && raw_word[count + 2] === undefined))) {
				spt_word += 'i';
				ipa_word += 'ɪ';
			}
			// kwyC
			else if (raw_word[count - 2] == 'k' && raw_word[count - 1] == 'w' && is_it_consonant (raw_word[count + 1])) {
				spt_word += 'ü';
				ipa_word += 'y';
			}
			// quyC
			else if (raw_word[count - 2] == 'q' && raw_word[count - 1] == 'u' && is_it_consonant (raw_word[count + 1])) {
				spt_word += 'ü';
				ipa_word += 'y';
			}
			// VyC
			else if (is_it_vowel (raw_word[count - 1]) && is_it_consonant (raw_word[count + 1])) {
				spt_word += 'y';
				ipa_word += 'ɪ̯';
			}
			// CyV
			else if (is_it_consonant (raw_word[count - 1]) && is_it_vowel (raw_word[count + 1])) {
				spt_word += 'y';
				ipa_word += 'j';
			}
			// Vwy(a/e/o/u) except when the fist V is an "i"
			else if (is_it_vowel(raw_word[count - 2]) && raw_word[count - 1] == 'w' && (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'e' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u')) {
				spt_word += 'y';
				ipa_word += 'j';
			}
			// Vy(a/e/o/u) except when the fist V is an "i"
			else if (is_it_vowel(raw_word[count - 1]) && raw_word[count - 1] != 'i' && (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'e' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u')) {
				spt_word += 'y';
				if (raw_word[count - 1] != 'y') {ipa_word += 'ɪ̯';}
				else {ipa_word += 'j';}
			}
			// 0y(a/e/o/u)
			else if (raw_word[count - 1] === undefined && (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'e' || raw_word[count + 1] == 'i' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u')) {
				spt_word += 'y';
				ipa_word += 'j';
			}
			// This one is only to prevent that the next one will return ɪ̯ (so iɪ̯) if the previous vowel is "i"
			/*else if (raw_word[count - 1] == 'i') {
				spt_word += 'y';
				ipa_word += 'j';
			}*/
			// (a/o)(u/w)y
			else if ((raw_word[count - 2] == 'a' || raw_word[count - 2] == 'o') && (raw_word[count - 1] == 'u' || raw_word[count - 1] == 'w')) {
				spt_word += 'y';
				ipa_word += 'j';
			}
			else {
				spt_word += 'y';
				ipa_word += 'ɪ̯';
			}

		}

		/***************************************************************
		****************************************************************
		******* B
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'b') {
			spt_word += 'b';
			ipa_word += 'b';

			// If it's "bh"
			if (raw_word[count + 1] == 'h') {
					count++; // For jumping the "h"
			}
			else if (raw_word[count + 1] == 'b') {
					count++; // For jumping the "b"
			}
		}

		/***************************************************************
		****************************************************************
		******* C
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'c') {
			// c(a/o/u)
			if (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u') {
				spt_word += 'k';
				ipa_word += 'k';
			}
			// c(e/i/y)
			else if (raw_word[count + 1] == 'e' || raw_word[count + 1] == 'i' || raw_word[count + 1] == 'y') {
				spt_word += 'ts';
				ipa_word += 't͡s';
			}
			// chC
			else if (raw_word[count + 1] == 'h' && is_it_consonant (raw_word[count + 2])) {
				spt_word += 'k';
				ipa_word += 'k';
				count++; // For jumping the "h"
			}
			// ch(V/0)
			else if (raw_word[count + 1] == 'h') {
				spt_word += 'tc';
				if (raw_word[count + 2] === undefined) { // It seems redundant, but if I allow this even for -chV- words, this "ŧʃ" will mess everything
					ipa_word += 'ŧʃ';
						is_there_bizarre_t = true;
				}
				else {
					ipa_word += 't͡ʃ';
				}
				count++; // For jumping the "h"
			}
			// ck
			else if (raw_word[count + 1] == 'k') {
				spt_word += 'k';
				ipa_word += 'k';
				count++; // For jumping the "k"
			}
			// cc(a/o/u/C)
			else if (raw_word[count + 1] == 'c' && (raw_word[count + 2] == 'a' || raw_word[count + 2] == 'o' || raw_word[count + 2] == 'u' || is_it_consonant(raw_word[count + 2]))) {
				spt_word += 'k';
				ipa_word += 'k';
				count++; // For jumping the "c"
			}
			else {
				spt_word += 'k';
				ipa_word += 'k';
			}
		}
		/***************************************************************
		****************************************************************
		******* D
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'd') {
			spt_word += 'd';
			ipa_word += 'd';

			// If it's "dh"
			if (raw_word[count + 1] == 'h') {
					count++; // For jumping the "h"
			}
			// If it's "dd"
			else if (raw_word[count + 1] == 'd') {
					count++; // For jumping the "d"
			}
		}

		/***************************************************************
		****************************************************************
		******* F
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'f') {
			spt_word += 'f';
			ipa_word += 'f';

			// If it's "ff"
			if (raw_word[count + 1] == 'f') {
					count++; // For jumping the "f"
			}
		}
		/***************************************************************
		****************************************************************
		******* G
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'g') {
			// g(a/o/u)
			if (raw_word[count + 1] == 'a' || raw_word[count + 1] == 'o' || raw_word[count + 1] == 'u') {
				spt_word += 'g';
				ipa_word += 'g';
			}
			// g(e/i/y)
			else if (raw_word[count + 1] == 'e' || raw_word[count + 1] == 'i' || raw_word[count + 1] == 'y') {
				spt_word += 'dj';
				ipa_word += 'd͡ʒ';
			}
			// gnC. For words like "kohgnt" whose pronunciation is {kO:nyët}
			else if (raw_word[count + 1] == 'n' && is_it_consonant(raw_word[count + 2])) {
				spt_word += 'nyë';
				ipa_word += 'njə';
				count++; // For jumping the "n"
			}
			// gn
			else if (raw_word[count + 1] == 'n') {
				spt_word += 'ny';
				ipa_word += 'nj';
				count++; // For jumping the "n"
			}
			// gh
			else if (raw_word[count + 1] == 'h') {
				spt_word += 'g';
				ipa_word += 'g';
				count++; // For jumping the "h"
			}
			// gg(a/o/u/C/0)
			else if (raw_word[count + 1] == 'g' && (raw_word[count + 2] == 'a' || raw_word[count + 2] == 'o' || raw_word[count + 2] == 'u' || is_it_consonant(raw_word[count + 2]) || raw_word[count + 2] === undefined)) {
				spt_word += 'g';
				ipa_word += 'g';
				count++; // For jumping the "g"
			}
			else {
				spt_word += 'g';
				ipa_word += 'g';
			}
		}

		/***************************************************************
		****************************************************************
		******* H
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'h') {
			// VhC
			if (is_it_vowel (raw_word[count - 1]) && is_it_consonant (raw_word[count + 1])) {
				spt_word += ':';
				ipa_word += 'ː';
			}
			// Vhe(s)0
			else if (is_it_vowel (raw_word[count - 1]) && raw_word[count + 1] == 'e' && (raw_word[count + 2] === undefined || (raw_word[count + 2] == 's' && raw_word[count + 3] === undefined))) {
				spt_word += ':';
				ipa_word += 'ː';
			}
			else {
				spt_word += 'h';
				ipa_word += 'h';
			}
		}

		/***************************************************************
		****************************************************************
		******* J
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'j') {
			spt_word += 'j';
			ipa_word += 'ʒ';
		}

		/***************************************************************
		****************************************************************
		******* K
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'k') {
			// kh
			if (raw_word[count + 1] == 'h') {
				spt_word += 'q';
				ipa_word += 'x';
				count++; // For jumping the "h"
			}
			else {
				spt_word += 'k';
				ipa_word += 'k';
			}
		}

		/***************************************************************
		****************************************************************
		******* L
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'l') {
			spt_word += 'l';
			ipa_word += 'l';

			// If it's "ll"
			if (raw_word[count + 1] == 'l') {
					count++; // For jumping the "l"
			}
		}

		/***************************************************************
		****************************************************************
		******* M
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'm') {
			spt_word += 'm';
			ipa_word += 'm';

			// If it's "mm"
			if (raw_word[count + 1] == 'm') {
					count++; // For jumping the "m"
			}
		}

		/***************************************************************
		****************************************************************
		******* N
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'n') {
			// IPA nk
			if (raw_word[count + 1] == 'k') {
				spt_word += 'n';
				ipa_word += 'ŋ';
			}
			// IPA ng(0/a/o/u)
			else if (raw_word[count + 1] == 'g' && (raw_word[count + 2] === undefined || is_it_consonant(raw_word[count + 2]) || raw_word[count + 2] == 'a' || raw_word[count + 2] == 'o' || raw_word[count + 2] == 'u')) {
				spt_word += 'n';
				ipa_word += 'ŋ';
			}
			// nn
			else if (raw_word[count + 1] == 'n') {
				spt_word += 'n';
				ipa_word += 'n';
				count++; // For jumping the "n"
			}
			else {
				spt_word += 'n';
				ipa_word += 'n';
			}
		}

		/***************************************************************
		****************************************************************
		******* P
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'p') {
			// kh
			if (raw_word[count + 1] == 'h') {
				spt_word += 'f';
				ipa_word += 'f';
				count++; // For jumping the "h"
			}
			// pp
			else if (raw_word[count + 1] == 'p') {
				spt_word += 'p';
				ipa_word += 'p';
				count++; // For jumping the "p"
			}
			else {
				spt_word += 'p';
				ipa_word += 'p';
			}
		}

		/***************************************************************
		****************************************************************
		******* Q
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'q') {
			// qu(a/o/u)
			if (raw_word[count + 1] == 'u' && (raw_word[count + 2] == 'a' || raw_word[count + 2] == 'o' || raw_word[count + 2] == 'u')) {
				spt_word += 'kw';
				ipa_word += 'kʷ';
				count++; // For jumping the "u"
			}
			// qu(e/i/y)
			else if (raw_word[count + 1] == 'u' && (raw_word[count + 2] == 'e' || raw_word[count + 2] == 'i' || raw_word[count + 2] == 'y')) {
				spt_word += 'k';
				ipa_word += 'k';
				count++; // For jumping the "u"
			}
			else {
				spt_word += '#ERROR#'; // For showing an error, probably caused by incorrect input
				ipa_word += '#ERROR#'; // For showing an error, probably caused by incorrect input
				stress = true; // For preventing that this word enters the phase of correction
				count++; // For jumping the "u"
			}
		}

		/***************************************************************
		****************************************************************
		******* R
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'r') {
			// rV
			if (is_it_vowel (raw_word[count + 1])) {
				spt_word += 'ř';
					is_there_bizarre_r = true;
				ipa_word += 'ʀ';
			}
			// rrh
			else if (raw_word[count + 1] == 'r' && raw_word[count + 2] == 'h') {
				spt_word += 'řř';
					is_there_bizarre_r = true;
				ipa_word += 'r';
				count++; // For jumping the "r"
				count++; // For jumping the "h"
			}
			// rr
			else if (raw_word[count + 1] == 'r') {
				spt_word += 'řř';
					is_there_bizarre_r = true;
				ipa_word += 'r';
				count++; // For jumping the "r"
			}
			// rh
			else if (!(is_it_vowel(raw_word[count - 1])) && raw_word[count + 1] == 'h') {
				spt_word += 'řř';
					is_there_bizarre_r = true;
				ipa_word += 'r';
				count++; // For jumping the "h"
			}
			// Vrh0
			else if (is_it_vowel(raw_word[count - 1]) && raw_word[count + 1] == 'h' && raw_word[count + 2] === undefined) {
				spt_word += 'řř';
					is_there_bizarre_r = true;
				ipa_word += 'r';
				count++; // For jumping the "h"
			}
			// rl
			else if (raw_word[count + 1] == 'l') {
				spt_word += 'rl';
				if (raw_word[count - 1] === undefined || is_it_consonant (raw_word[count - 1])) { // If it is the first letter of the word or is just after a consonant, it cannot sound like /ʁ/
					// Vhrl
					if (is_it_vowel(raw_word[count - 2]) && raw_word[count - 1] == 'h') {
						ipa_word += 'ʁl';
					}
					// The rest
					else {
						ipa_word += 'ɺ';
					}
				}
				else {
					ipa_word += 'ʁl';
				}
				count++; // For jumping the "l"
			}
			// buggy -Vrr0
			else if (is_it_vowel(raw_word[count - 2]) && raw_word[count - 1] == 'r' && raw_word[count + 1] === undefined) {
				spt_word += 'řř';
					is_there_bizarre_r = true;
				ipa_word += 'ʀ';
			}
			else {
				// Vhr
				if (is_it_vowel(raw_word[count - 2]) && raw_word[count - 1] == 'h') {
					spt_word += 'r';
					ipa_word += 'ʁ';
				}
				// If it is the first letter of the word or is just after a consonant, it cannot sound like /ʁ/
				else if (raw_word[count - 1] === undefined || is_it_consonant (raw_word[count - 1])) {
					spt_word += 'ř';
						is_there_bizarre_r = true;
					ipa_word += 'ʀ';
				}
				else {
					spt_word += 'r';
					ipa_word += 'ʁ';
				}
			}
		}

		/***************************************************************
		****************************************************************
		******* S
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 's') {
			// VsV
			if ((is_it_vowel_without_wy (raw_word[count - 1]) || ((is_it_consonant(raw_word[count - 2]) || raw_word[count - 2] == undefined) && raw_word[count - 1] == 'y')) && (is_it_vowel_without_wy (raw_word[count + 1]) || (raw_word[count + 1] == 'y' && (is_it_consonant(raw_word[count + 2]) || raw_word[count + 2] == undefined)))) {
				spt_word += 'z';
				ipa_word += 'z';
			}
			// ss
			else if (raw_word[count + 1] == 's') {
				spt_word += 's';
				ipa_word += 's';
				count++; // For jumping the "s"
			}
			// sh
			else if ((raw_word[count + 1] == 'h')) {
				spt_word += 'x';
				ipa_word += 'ç';
				count++; // For jumping the "h"
			}
			// sc(a/o/u)
			else if (raw_word[count + 1] == 'c' && (raw_word[count + 2] == 'a' || raw_word[count + 2] == 'o' || raw_word[count + 2] == 'u')) {
				spt_word += 'sk';
				ipa_word += 'sk';
				count++; // For jumping the "c"
			}
			// sc(e/i/y)
			else if (raw_word[count + 1] == 'c' && (raw_word[count + 2] == 'e' || raw_word[count + 2] == 'i' || raw_word[count + 2] == 'y')) {
				spt_word += 's';
				ipa_word += 's';
				count++; // For jumping the "c"
			}
			// sch
			else if (raw_word[count + 1] == 'c' && raw_word[count + 2] == 'h') {
				spt_word += 'c';
				ipa_word += 'ʃ';
				count++; // For jumping the "c"
				count++; // For jumping the "h"
			}
			// Vs0
			else if (is_it_vowel (raw_word[count - 1]) && (raw_word[count + 2] === undefined)) {
				spt_word += 's';
				ipa_word += 's';
			}
			// s(w/y)(s)0
			else if ((raw_word[count + 1] == 'w' || raw_word[count + 1] == 'y') && ((raw_word[count + 2] == 's' && raw_word[count + 3] === undefined) || raw_word[count + 2] === undefined))
			{
				spt_word += 'z';
				ipa_word += 'z';
			}
			// (b/g/d)s0
			else if ((raw_word[count - 1] == 'b' || raw_word[count - 1] == 'g' || raw_word[count - 1] == 'd') && raw_word[count + 1] === undefined)
			{
				spt_word += 'z';
				ipa_word += 'z';
			}
			// xs0
			else if (raw_word[count - 1] == 'x' && raw_word[count + 1] === undefined)
			{
				// Do nothing
			}
			else {
				spt_word += 's';
				ipa_word += 's';
			}
		}

		/***************************************************************
		****************************************************************
		******* T
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 't') {
			// th
			if (raw_word[count + 1] == 'h') {
				// (s/c/j)th
				if (raw_word[count - 1] == 's' || raw_word[count - 1] == 'c' || raw_word[count - 1] == 'j') {
					spt_word += 't';
					ipa_word += 't';
				}
				// ths
				else if (raw_word[count + 2] == 's' && raw_word[count + 3] !== undefined) {
					spt_word += 'ts';
					ipa_word += 't͡s';
					count++; // For jumping the "s". The jumping of the "h" already will be made after this chain of conditions
				}
				// Ordinary "th"
				else {
					spt_word += '§';
					ipa_word += 'θ';
				}
				count++; // For jumping the "h"
			}
			// tt
			else if (raw_word[count + 1] == 't') {
				spt_word += 't';
				ipa_word += 't';
				count++; // For jumping the "t"
			}
			// Ordinary "t"
			else {
				spt_word += 't';
				ipa_word += 't';
			}
		}

		/***************************************************************
		****************************************************************
		******* V
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'v') {
			// vv
			if (raw_word[count + 1] == 'v') {
				spt_word += 'v';
				ipa_word += 'v';
				count++; // For jumping the "v"
			}
			else {
				spt_word += 'v';
				ipa_word += 'v';
			}
		}

		/***************************************************************
		****************************************************************
		******* X
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'x') {
			spt_word += 'ks';
			ipa_word += 'ks';
		}

		/***************************************************************
		****************************************************************
		******* Z
		****************************************************************
		***************************************************************/

		else if (raw_word[count] == 'z') {
			spt_word += 'dz';
			ipa_word += 'dz';

			// If it's "zz"
			if (raw_word[count + 1] == 'z') {
					count++; // For jumping the "z"
			}
		}

		/***************************************************************
		****************************************************************
		******* FALLBACK
		****************************************************************
		***************************************************************/

		else {
			spt_word += "";
		}

	}


	// Let's remove any "ů" from our SPT transcription
	if (is_there_bizarre_u && !(!(stress) && ((is_there_more_than_one_vowel_ignoring_last_e (word)) || is_there_an_au))) {
		spt_word_length = spt_word.length;
		spt_word = spt_word.split("");
		for (var count = 0; count <= (spt_word_length - 1) ; count++) {
			if (spt_word[count] == 'ů') {
				spt_word[count] = 'u';
			}
		}
		is_there_bizarre_u = false;
		spt_word = spt_word.join("");
	}

	// Let's remove any "ř" from our SPT transcription
	if (is_there_bizarre_r && !(!(stress) && ((is_there_more_than_one_vowel_ignoring_last_e (word)) || is_there_an_au))) {
		spt_word_length = spt_word.length;
		spt_word = spt_word.split("");
		for (var count = 0; count <= (spt_word_length - 1) ; count++) {
			if (spt_word[count] == 'ř') {
				spt_word[count] = 'r';
			}
		}
		is_there_bizarre_u = false;
		spt_word = spt_word.join("");
	}


	/***************************************************************
	****************************************************************
	****************************************************************
	******* CORRECTION PHASE
	****************************************************************
	****************************************************************
	***************************************************************/

	if (!(stress) && ((is_there_more_than_one_vowel_ignoring_last_e (word)) || is_there_an_au))
	{
		spt_word_length = spt_word.length;
		ipa_word_length = ipa_word.length;

		/***************************************************************
		****************************************************************
		******* SPT_WORD
		****************************************************************
		***************************************************************/

		spt_word = spt_word.split(""); // We need to split the variable "spt_word"

		for (var count = (spt_word_length - 1); count >= 0 ; count--) {

			if (is_it_vowel(spt_word[count]) && (spt_word[count + 1] === undefined || (spt_word[count + 1] == 's' && spt_word[count + 2] === undefined))) {
				// Do nothing
			}
			else {
				if (spt_word[count] == 'a' && !(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && !(spt_word[count + 1] == 'm' && (spt_word[count + 3] == 'n' || spt_word[count + 4] == 'n') && (spt_word[count + 4] == 't' || spt_word[count + 5] == 't') && (((spt_word[count + 5] == 's' || spt_word[count + 6] == 's') && (spt_word[count + 6] === undefined || spt_word[count + 7] === undefined)) || (spt_word[count + 4] === undefined || spt_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(spt_word[count - 2]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 4]))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'A';
					break;
				}
				else if (spt_word[count] == 'ä' && !(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && !(spt_word[count + 1] == 'm' && (spt_word[count + 3] == 'n' || spt_word[count + 4] == 'n') && (spt_word[count + 4] == 't' || spt_word[count + 5] == 't') && (((spt_word[count + 5] == 's' || spt_word[count + 6] == 's') && (spt_word[count + 6] === undefined || spt_word[count + 7] === undefined)) || (spt_word[count + 4] === undefined || spt_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(spt_word[count - 2]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 4]))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'Ä';
					break;
				}
				else if (spt_word[count] == 'e' && !(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'E';
					break;
				}
				else if (spt_word[count] == 'ë' && /*en(s)0*/!(spt_word[count + 1] == 'n' && (spt_word[count + 2] === undefined || (spt_word[count + 2] == 's' && spt_word[count + 3] === undefined))) && !(spt_word[count + 1] == ')' && /*0/s0*/(spt_word[count + 2] === undefined || (spt_word[count + 2] == 's' && spt_word[count + 3] === undefined))) && /*s0*/!(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && /*-Cw0*/!(is_it_consonant(spt_word[count + 1]) && spt_word[count + 2] == 'w' && spt_word[count + 3] === undefined) && /*-CCw0*/!(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && spt_word[count + 3] == 'w' && spt_word[count + 4] === undefined) && /*-CCCw0*/!(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && is_it_consonant(spt_word[count + 3]) && spt_word[count +4] == 'w' && spt_word[count + 5] === undefined) && /*eC(s)0*/!(is_it_consonant(spt_word[count + 1]) && (spt_word[count + 1] != spt_word[count + 2] /*to avoid -ess*/) && (spt_word[count + 2] === undefined || ((spt_word[count + 2] == 's' || ((spt_word[count + 1] == 'b' || spt_word[count + 1] == 'g' || spt_word[count + 1] == 'd') && spt_word[count + 2] == 'z')) && spt_word[count + 3] === undefined))) && /*eCC(s)0*/!(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && (spt_word[count + 1] != spt_word[count + 2]) && (spt_word[count + 3] === undefined || ((spt_word[count + 3] == 's' || ((spt_word[count + 2] == 'b' || spt_word[count + 2] == 'g' || spt_word[count + 2] == 'd') && spt_word[count + 3] == 'z')) && spt_word[count + 4] === undefined))) && /*eCCC(s)0*/!(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && is_it_consonant(spt_word[count + 3]) && !(spt_word[count + 1] == spt_word[count + 2] || spt_word[count + 2] == spt_word[count + 3]) && (spt_word[count + 4] === undefined || ((spt_word[count + 4] == 's' || ((spt_word[count + 3] == 'b' || spt_word[count + 3] == 'g' || spt_word[count + 3] == 'd') && spt_word[count + 4] == 'z')) && spt_word[count + 5] === undefined))) && /*et(s)0*/!(spt_word[count + 1] == 't' && (spt_word[count + 2] === undefined || (spt_word[count + 3] === 's' && spt_word[count + 4] === undefined))) && /*er(s)0*/!(spt_word[count + 1] == 'r' && (spt_word[count + 2] === undefined || (spt_word[count + 2] == 's' && spt_word[count + 3] === undefined))) && /*el(s)0*/!(spt_word[count + 1] == 'l' && (spt_word[count + 2] === undefined || (spt_word[count + 2] == 's' && spt_word[count + 3] === undefined))) && /*ew(s)0*/!(spt_word[count + 1] == 'w' && (spt_word[count + 2] === undefined || (spt_word[count + 2] == 's' && spt_word[count + 3] === undefined))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'E';
					break;
				}
				else if (spt_word[count] == 'i' && !(spt_word[count - 1] == 'a') && !(spt_word[count + 1] == 'n' && spt_word[count + 2] == 'g') && !(is_it_consonant(spt_word[count + 1]) && spt_word[count + 2] === undefined) && !(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && spt_word[count + 3] === undefined) && !(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && is_it_consonant(spt_word[count + 3]) && spt_word[count + 4] === undefined) && !(spt_word[count + 1] == 'm' && (spt_word[count + 3] == 'n' || spt_word[count + 4] == 'n') && (spt_word[count + 4] == 't' || spt_word[count + 5] == 't') && (((spt_word[count + 5] == 's' || spt_word[count + 6] == 's') && (spt_word[count + 6] === undefined || spt_word[count + 7] === undefined)) || (spt_word[count + 4] === undefined || spt_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(spt_word[count - 2]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 4]))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'I';
					break;
				}
				else if (spt_word[count] == 'o' && !(spt_word[count - 1] == 'e') && !(spt_word[count - 1] == 'a') && !(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && !(spt_word[count + 1] == 'm' && (spt_word[count + 3] == 'n' || spt_word[count + 4] == 'n') && (spt_word[count + 4] == 't' || spt_word[count + 5] == 't') && (((spt_word[count + 5] == 's' || spt_word[count + 6] == 's') && (spt_word[count + 6] === undefined || spt_word[count + 7] === undefined)) || (spt_word[count + 4] === undefined || spt_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(spt_word[count - 2]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 4]))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'O';
					break;
				}
				else if (spt_word[count] == 'ö' && !(spt_word[count - 1] == 'e') && !(spt_word[count - 1] == 'a') && !(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && !(spt_word[count + 1] == 'm' && (spt_word[count + 3] == 'n' || spt_word[count + 4] == 'n') && (spt_word[count + 4] == 't' || spt_word[count + 5] == 't') && (((spt_word[count + 5] == 's' || spt_word[count + 6] == 's') && (spt_word[count + 6] === undefined || spt_word[count + 7] === undefined)) || (spt_word[count + 4] === undefined || spt_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(spt_word[count - 2]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 4]))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'Ö';
					break;
				}
				else if (spt_word[count] == 'u' && !(spt_word[count - 1] == 'a') && !(spt_word[count - 1] == 'e') && !(spt_word[count - 1] == 'o') && !(spt_word[count + 1] == 'm' && spt_word[count + 2] === undefined) && !(spt_word[count + 1] == 's' && spt_word[count + 2] === undefined) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'U';
					break;
				}
				else if (spt_word[count] == 'ü' && !(spt_word[count - 1] == 'a') && !(is_it_consonant(spt_word[count + 1]) && spt_word[count + 2] === undefined) && !(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && spt_word[count + 3] === undefined) && !(is_it_consonant(spt_word[count + 1]) && is_it_consonant(spt_word[count + 2]) && is_it_consonant(spt_word[count + 3]) && spt_word[count + 4] === undefined) && !(spt_word[count + 1] == 'm' && (spt_word[count + 3] == 'n' || spt_word[count + 4] == 'n') && (spt_word[count + 4] == 't' || spt_word[count + 5] == 't') && (((spt_word[count + 5] == 's' || spt_word[count + 6] == 's') && (spt_word[count + 6] === undefined || spt_word[count + 7] === undefined)) || (spt_word[count + 4] === undefined || spt_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(spt_word[count - 2]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 4]))) && /*-ment*/ !((is_it_vowel(spt_word[count - 5]) || is_it_vowel(spt_word[count - 4]) || is_it_vowel(spt_word[count - 3]) || is_it_vowel(spt_word[count - 2])) && (spt_word[count + 1] == 'm' || spt_word[count + 1] == 'w') && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n' && spt_word[count + 4] == 't' && (spt_word[count + 5] === undefined || (spt_word[count + 5] == 's' && spt_word[count + 6] === undefined))))
				{
					spt_word[count] = 'Ü';
					break;
				}
				// For -uwen words
				else if (spt_word[count] == 'ü' && spt_word[count + 1] == 'w' && spt_word[count + 2] == 'ë' && spt_word[count + 3] == 'n')
				{
					spt_word[count] = 'Ü';
					break;
				}
				else
				{
					spt_word[count] = spt_word[count];
				}
			}
		}

		// Let's remove any "ů" from our SPT transcription
		if (is_there_bizarre_u) {
			spt_word = spt_word.join("");
			spt_word_length = spt_word.length;
			spt_word = spt_word.split("");
			for (var count = 0; count <= (spt_word_length - 1) ; count++) {
				if (spt_word[count] == 'ů') {
					spt_word[count] = 'u';
				}
			}
		}

		// Let's remove any "ř" from our SPT transcription
		if (is_there_bizarre_r) {
			spt_word = spt_word.join("");
			spt_word_length = spt_word.length;
			spt_word = spt_word.split("");
			for (var count = 0; count <= (spt_word_length - 1) ; count++) {
				if (spt_word[count] == 'ř') {
					spt_word[count] = 'r';
				}
			}
		}

		//Now we join back the variable "spt_word"
		spt_word = spt_word.join("");

		/***************************************************************
		****************************************************************
		******* IPA_WORD
		****************************************************************
		***************************************************************/

		ipa_word = ipa_word.split(""); // We need to split the variable "spt_word"

		for (var count = (ipa_word_length - 1); count >= 0 ; count--) {

			if (is_it_vowel(ipa_word[count]) && (ipa_word[count + 1] === undefined || (ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined))) {
				// Do nothing
			}
			else {
				if ((ipa_word[count] == 'a' || ipa_word[count] == 'ɐ') && !(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined) && !(ipa_word[count + 1] == 'm' && (ipa_word[count + 3] == 'n' || ipa_word[count + 4] == 'n') && (ipa_word[count + 4] == 't' || ipa_word[count + 5] == 't') && (((ipa_word[count + 5] == 's' || ipa_word[count + 6] == 's') && (ipa_word[count + 6] === undefined || ipa_word[count + 7] === undefined)) || (ipa_word[count + 4] === undefined || ipa_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(ipa_word[count - 2]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 4]))) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>a</u></strong>';
					break;
				}
				else if ((ipa_word[count] == 'ɛ') && !(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined) && !(ipa_word[count + 1] == 'm' && (ipa_word[count + 3] == 'n' || ipa_word[count + 4] == 'n') && (ipa_word[count + 4] == 't' || ipa_word[count + 5] == 't') && (((ipa_word[count + 5] == 's' || ipa_word[count + 6] == 's') && (ipa_word[count + 6] === undefined || ipa_word[count + 7] === undefined)) || (ipa_word[count + 4] === undefined || ipa_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(ipa_word[count - 2]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 4]))) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>ɛ</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'e' && !(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>e</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'ə' && /*en(s)0*/!(ipa_word[count + 1] == 'n' && (ipa_word[count + 2] === undefined || (ipa_word[count + 2] == 's' && ipa_word[count + 3] === undefined))) && /*)(s)*/!(ipa_word[count + 1] == ')' && (ipa_word[count + 2] === undefined || (ipa_word[count + 2] == 's' && ipa_word[count + 3] === undefined))) && /*s*/!(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined)  && /*-Cw0*/!(is_it_consonant(ipa_word[count + 1]) && (ipa_word[count + 2] == 'ʊ' && raw_word[word_length - 1] == 'w') && ipa_word[count + 3] === undefined) && /*-CCw0*/!(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && (ipa_word[count + 3] == 'ʊ' && raw_word[word_length - 1] == 'w') && ipa_word[count + 4] === undefined) && /*-CCCw0*/!(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && is_it_consonant(ipa_word[count + 3]) && (ipa_word[count + 4] == 'ʊ' && raw_word[word_length - 1] == 'w') && ipa_word[count + 5] === undefined) && /*eC(s)0*/!(is_it_consonant(ipa_word[count + 1]) && (ipa_word[count + 1] != ipa_word[count + 2] /*to avoid -ess*/) && (ipa_word[count + 2] === undefined || ((ipa_word[count + 2] == 's' || ((ipa_word[count + 1] == 'b' || ipa_word[count + 1] == 'g' || ipa_word[count + 1] == 'd') && ipa_word[count + 2] == 'z')) && ipa_word[count + 3] === undefined))) && /*eCC(s)0*/!(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && (ipa_word[count + 1] != ipa_word[count + 2]) && (ipa_word[count + 3] === undefined || ((ipa_word[count + 3] == 's' || ((ipa_word[count + 2] == 'b' || ipa_word[count + 2] == 'g' || ipa_word[count + 2] == 'd') && ipa_word[count + 3] == 'z')) && ipa_word[count + 4] === undefined))) && /*eCCC(s)0*/!(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && is_it_consonant(ipa_word[count + 3]) && !(ipa_word[count + 1] == ipa_word[count + 2] || ipa_word[count + 2] == ipa_word[count + 3]) && (ipa_word[count + 4] === undefined || ((ipa_word[count + 4] == 's' || ((ipa_word[count + 3] == 'b' || ipa_word[count + 3] == 'g' || ipa_word[count + 3] == 'd') && ipa_word[count + 4] == 'z')) && ipa_word[count + 5] === undefined))) && /*et(s)0*/!(ipa_word[count + 1] == 't' && (ipa_word[count + 2] === undefined || (ipa_word[count + 3] === 's' && ipa_word[count + 4] === undefined))) && /*er(s)0*/!(ipa_word[count + 1] == 'ʁ' && (ipa_word[count + 2] === undefined || (ipa_word[count + 2] == 's' && ipa_word[count + 3] === undefined))) && /*el(s)0*/!(ipa_word[count + 1] == 'l' && (ipa_word[count + 2] === undefined || (ipa_word[count + 2] == 's' && ipa_word[count + 3] === undefined))) && /*ew(s)0*/!((raw_word[word_length - 1] == "w" && (count == (ipa_word_length - 3))) || (raw_word[word_length - 2] == "w" && raw_word[word_length - 1] == "s")) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>e</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'i' && !(ipa_word[count - 1] == 'a') && !(ipa_word[count + 1] == 'n' && ipa_word[count + 2] == 'g') && !(is_it_consonant(ipa_word[count + 1]) && ipa_word[count + 2] === undefined) && !(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && ipa_word[count + 3] === undefined) && !(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && is_it_consonant(ipa_word[count + 3]) && ipa_word[count + 4] === undefined) && !(ipa_word[count + 1] == 'm' && (ipa_word[count + 3] == 'n' || ipa_word[count + 4] == 'n') && (ipa_word[count + 4] == 't' || ipa_word[count + 5] == 't') && (((ipa_word[count + 5] == 's' || ipa_word[count + 6] == 's') && (ipa_word[count + 6] === undefined || ipa_word[count + 7] === undefined)) || (ipa_word[count + 4] === undefined || ipa_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(ipa_word[count - 2]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 4]))) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>i</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'o' && !(ipa_word[count - 1] == 'e') && !(ipa_word[count - 1] == 'a') && !(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined) && !(ipa_word[count + 1] == 'm' && (ipa_word[count + 3] == 'n' || ipa_word[count + 4] == 'n') && (ipa_word[count + 4] == 't' || ipa_word[count + 5] == 't') && (((ipa_word[count + 5] == 's' || ipa_word[count + 6] == 's') && (ipa_word[count + 6] === undefined || ipa_word[count + 7] === undefined)) || (ipa_word[count + 4] === undefined || ipa_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(ipa_word[count - 2]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 4]))) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>o</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'ø' && !(ipa_word[count - 1] == 'e') && !(ipa_word[count - 1] == 'a') && !(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined) && !(ipa_word[count + 1] == 'm' && (ipa_word[count + 3] == 'n' || ipa_word[count + 4] == 'n') && (ipa_word[count + 4] == 't' || ipa_word[count + 5] == 't') && (((ipa_word[count + 5] == 's' || ipa_word[count + 6] == 's') && (ipa_word[count + 6] === undefined || ipa_word[count + 7] === undefined)) || (ipa_word[count + 4] === undefined || ipa_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(ipa_word[count - 2]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 4]))) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>ø</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'u' && !(ipa_word[count - 1] == 'a') && !(ipa_word[count - 1] == 'e') && !(ipa_word[count - 1] == 'o') && !(ipa_word[count + 1] == 'm' && ipa_word[count + 2] === undefined) && !(ipa_word[count + 1] == 's' && ipa_word[count + 2] === undefined) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>u</u></strong>';
					break;
				}
				else if (ipa_word[count] == 'y' && !(ipa_word[count - 1] == 'a') && !(is_it_consonant(ipa_word[count + 1]) && ipa_word[count + 2] === undefined) && !(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && ipa_word[count + 3] === undefined) && !(is_it_consonant(ipa_word[count + 1]) && is_it_consonant(ipa_word[count + 2]) && is_it_consonant(ipa_word[count + 3]) && ipa_word[count + 4] === undefined) && !(ipa_word[count + 1] == 'm' && (ipa_word[count + 3] == 'n' || ipa_word[count + 4] == 'n') && (ipa_word[count + 4] == 't' || ipa_word[count + 5] == 't') && (((ipa_word[count + 5] == 's' || ipa_word[count + 6] == 's') && (ipa_word[count + 6] === undefined || ipa_word[count + 7] === undefined)) || (ipa_word[count + 4] === undefined || ipa_word[count + 6] === undefined)) && ((raw_word[raw_word.strlen - 4] == 'm' && raw_word[raw_word.strlen - 3] == 'e' && raw_word[raw_word.strlen - 2] == 'n' && raw_word[raw_word.strlen - 1] == 't') || (raw_word[raw_word.strlen - 5] == 'm' && raw_word[raw_word.strlen - 4] == 'e' && raw_word[raw_word.strlen - 3] == 'n' && raw_word[raw_word.strlen - 2] == 't' && raw_word[raw_word.strlen - 1] == 's')) && (is_it_vowel(ipa_word[count - 2]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 4]))) && /*-ment*/ !((is_it_vowel(ipa_word[count - 5]) || is_it_vowel(ipa_word[count - 4]) || is_it_vowel(ipa_word[count - 3]) || is_it_vowel(ipa_word[count - 2])) && (ipa_word[count + 1] == 'm' || ipa_word[count + 1] == 'w') && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n' && ipa_word[count + 4] == 't' && (ipa_word[count + 5] === undefined || (ipa_word[count + 5] == 's' && ipa_word[count + 6] === undefined))))
				{
					ipa_word[count] = '<strong><u>y</u></strong>';
					break;
				}
				// For -uwen words
				else if (ipa_word[count] == 'y' && ipa_word[count + 1] == 'w' && ipa_word[count + 2] == 'ə' && ipa_word[count + 3] == 'n')
				{
					ipa_word[count] = '<strong><u>y</u></strong>';
					break;
				}
				else
				{
					ipa_word[count] = ipa_word[count];
				}
			}
		}

		// Let's remove any "ŧʃ" from our SPT transcription
		if (is_there_bizarre_t) {
			ipa_word = ipa_word.join("");
			ipa_word_length = ipa_word.length;
			ipa_word = ipa_word.split("");
			for (var count = 0; count <= (ipa_word_length - 1) ; count++) {
				if (ipa_word[count] == 'ŧ' && ipa_word[count + 1] == 'ʃ') {
					ipa_word[count + 1] = '\0';
					ipa_word[count] = '\0';
					ipa_word = ipa_word.join("");
					ipa_word += "t͡ʃ";
					ipa_word = ipa_word.split("");
				}
			}
		}

		//Now we join back the variable "ipa_word"
		ipa_word = ipa_word.join("");
	}

	/***************************************************************
	****************************************************************
	******* MANUAL CORRECTIONS
	****************************************************************
	***************************************************************/

	if (word == "abghend") {
	spt_word = "abgEnd";
	ipa_word = "abg<strong><u>e</u></strong>nd";
	}
	else if (word == "abghends") {
		spt_word = "abgEndz";
		ipa_word = "abg<strong><u>e</u></strong>ndz";
	}
	else if (word == "abghens") {
		spt_word = "abgEns";
		ipa_word = "abg<strong><u>e</u></strong>ns";
	}
	else if (word == "abject") {
		spt_word = "abjEkt";
		ipa_word = "abʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "absect") {
		spt_word = "abzEkt";
		ipa_word = "abz<strong><u>e</u></strong>kt";
	}
	else if (word == "absent") {
		spt_word = "absEnt";
		ipa_word = "abs<strong><u>e</u></strong>nt";
	}
	else if (word == "absents") {
		spt_word = "absEnts";
		ipa_word = "abs<strong><u>e</u></strong>nts";
	}
	else if (word == "addic") {
		spt_word = "adIk";
		ipa_word = "ad<strong><u>i</u></strong>k";
	}
	else if (word == "addics") {
		spt_word = "adIks";
		ipa_word = "ad<strong><u>i</u></strong>ks";
	}
	else if (word == "addict") {
		spt_word = "adIkt";
		ipa_word = "ad<strong><u>i</u></strong>kt";
	}
	else if (word == "adhes") {
		spt_word = "adEs";
		ipa_word = "ad<strong><u>e</u></strong>s";
	}
	else if (word == "adhest") {
		spt_word = "adEst";
		ipa_word = "ad<strong><u>e</u></strong>st";
	}
	else if (word == "affec") {
		spt_word = "afEk";
		ipa_word = "af<strong><u>e</u></strong>k";
	}
	else if (word == "affecs") {
		spt_word = "afEks";
		ipa_word = "af<strong><u>e</u></strong>ks";
	}
	else if (word == "affect") {
		spt_word = "afEkt";
		ipa_word = "af<strong><u>e</u></strong>kt";
	}
	else if (word == "aflics") {
		spt_word = "aflIks";
		ipa_word = "afl<strong><u>i</u></strong>ks";
	}
	else if (word == "aflict") {
		spt_word = "aflIkt";
		ipa_word = "afl<strong><u>i</u></strong>kt";
	}
	else if (word == "aflig") {
		spt_word = "aflIg";
		ipa_word = "afl<strong><u>i</u></strong>g";
	}
	else if (word == "africa") {
		spt_word = "Afrika";
		ipa_word = "<strong><u>a</u></strong>fʀɪkɐ";
	}
	else if (word == "africas") {
		spt_word = "Afrikas";
		ipa_word = "<strong><u>a</u></strong>fʀɪkɐs";
	}
	else if (word == "agrement") {
		spt_word = "agrEmënt";
		ipa_word = "agʀ<strong><u>e</u></strong>mənt";
	}
	else if (word == "agrements") {
		spt_word = "agrEmënts";
		ipa_word = "agʀ<strong><u>e</u></strong>mənts";
	}
	else if (word == "alecs") {
		spt_word = "alEks";
		ipa_word = "al<strong><u>e</u></strong>ks";
	}
	else if (word == "alect") {
		spt_word = "alEkt";
		ipa_word = "al<strong><u>e</u></strong>kt";
	}
	else if (word == "aleg") {
		spt_word = "alEg";
		ipa_word = "al<strong><u>e</u></strong>g";
	}
	else if (word == "allus") {
		spt_word = "alUs";
		ipa_word = "al<strong><u>u</u></strong>s";
	}
	else if (word == "america") {
		spt_word = "amErika";
		ipa_word = "am<strong><u>e</u></strong>ʀikɐ";
	}
	else if (word == "americas") {
		spt_word = "amErikas";
		ipa_word = "am<strong><u>e</u></strong>ʀikɐs";
	}
	else if (word == "americas") {
		spt_word = "amErikas";
		ipa_word = "am<strong><u>e</u></strong>ʀikɐs";
	}
	else if (word == "annect") {
		spt_word = "anEkt";
		ipa_word = "an<strong><u>e</u></strong>kt";
	}
	else if (word == "annects") {
		spt_word = "anEkts";
		ipa_word = "an<strong><u>e</u></strong>kts";
	}
	else if (word == "annex") {
		spt_word = "anEks";
		ipa_word = "an<strong><u>e</u></strong>ks";
	}
	else if (word == "antigen") {
		spt_word = "antidjEn";
		ipa_word = "antid͡ʒ<strong><u>e</u></strong>n";
	}
	else if (word == "antigens") {
		spt_word = "antidjEns";
		ipa_word = "antid͡ʒ<strong><u>e</u></strong>ns";
	}
	else if (word == "antichrist") {
		spt_word = "antikrIst";
		ipa_word = "antikʀ<strong><u>i</u></strong>st";
	}
	else if (word == "antichrists") {
		spt_word = "antikrIsts";
		ipa_word = "antikʀ<strong><u>i</u></strong>sts";
	}
	else if (word == "anvers") {
		spt_word = "anvErs";
		ipa_word = "anv<strong><u>e</u></strong>ʁs";
	}
	else if (word == "anverst") {
		spt_word = "anvErst";
		ipa_word = "anv<strong><u>e</u></strong>ʁst";
	}
	else if (word == "arguments") {
		spt_word = "argÜmënts";
		ipa_word = "aʁg<strong><u>y</u></strong>mənts";
	}
	else if (word == "arrest") {
		spt_word = "arrEst";
		ipa_word = "ar<strong><u>e</u></strong>st";
	}
	else if (word == "arrests") {
		spt_word = "arrEsts";
		ipa_word = "ar<strong><u>e</u></strong>sts";
	}
	else if (word == "ascend") {
		spt_word = "asEnd";
		ipa_word = "as<strong><u>e</u></strong>nd";
	}
	else if (word == "ascends") {
		spt_word = "asEndz";
		ipa_word = "as<strong><u>e</u></strong>ndz";
	}
	else if (word == "ascens") {
		spt_word = "asEns";
		ipa_word = "as<strong><u>e</u></strong>ns";
	}
	else if (word == "aspercs") {
		spt_word = "aspErks";
		ipa_word = "asp<strong><u>e</u></strong>rks";
	}
	else if (word == "asperg") {
		spt_word = "aspErg";
		ipa_word = "asp<strong><u>e</u></strong>rg";
	}
	else if (word == "aspers") {
		spt_word = "aspErs";
		ipa_word = "asp<strong><u>e</u></strong>rs";
	}
	else if (word == "assist") {
		spt_word = "asIst";
		ipa_word = "as<strong><u>i</u></strong>st";
	}
	else if (word == "assortiment") {
		spt_word = "asortImënt";
		ipa_word = "asoʁt<strong><u>i</u></strong>mənt";
	}
	else if (word == "assortiments") {
		spt_word = "asortImënts";
		ipa_word = "asoʁt<strong><u>i</u></strong>mənts";
	}
	else if (word == "autobus") {
		spt_word = "Aotobus";
		ipa_word = "<strong><u>a</u></strong>ʊ̯tobus";
	}
    else if (word == "avid") {
		spt_word = "avId";
		ipa_word = "av<strong><u>i</u></strong>d";
	}
    else if (word == "avids") {
		spt_word = "avIdz";
		ipa_word = "av<strong><u>i</u></strong>dz";
	}
    else if (word == "avidt") {
		spt_word = "avIdt";
		ipa_word = "av<strong><u>i</u></strong>dt";
	}
	else if (word == "avis") {
		spt_word = "avIs";
		ipa_word = "av<strong><u>i</u></strong>s";
	}
	else if (word == "b") {
		spt_word = "be";
		ipa_word = "be";
	}
	else if (word == "bahia") {
		spt_word = "baIa";
		ipa_word = "ba<strong><u>i</u></strong>a";
	}
	else if (word == "bahian") {
		spt_word = "bayAn";
		ipa_word = "baɪ̯<strong><u>a</u></strong>n";
	}
	else if (word == "bahias") {
		spt_word = "baIas";
		ipa_word = "ba<strong><u>i</u></strong>as";
	}
	else if (word == "bayghtiwent") {
		spt_word = "bAygtiwënt";
		ipa_word = "b<strong><u>a</u></strong>ɪ̯gtiwənt";
	}
	else if (word == "becep") {
		spt_word = "bëtsEp";
		ipa_word = "bət͡s<strong><u>e</u></strong>p";
	}
	else if (word == "beceps") {
		spt_word = "bëtsEps";
		ipa_word = "bət͡s<strong><u>e</u></strong>ps";
	}
	else if (word == "becept") {
		spt_word = "bëtsEpt";
		ipa_word = "bət͡s<strong><u>e</u></strong>pt";
	}
	else if (word == "bediv") {
		spt_word = "bëdIv";
		ipa_word = "bəd<strong><u>i</u></strong>v";
	}
	else if (word == "bedivs") {
		spt_word = "bëdIvs";
		ipa_word = "bəd<strong><u>i</u></strong>vs";
	}
	else if (word == "bedivt") {
		spt_word = "bëdIvt";
		ipa_word = "bəd<strong><u>i</u></strong>vt";
	}
	else if (word == "beklas") {
		spt_word = "bëklAs";
		ipa_word = "bəkl<strong><u>a</u></strong>s";
	}
	else if (word == "beethoven") {
		spt_word = "bE:tho:fën";
		ipa_word = "b<strong><u>e</u></strong>ːthoːfən";
	}
	else if (word == "beethovens") {
		spt_word = "bE:tho:fëns";
		ipa_word = "b<strong><u>e</u></strong>ːthoːfəns";
	}
	else if (word == "befrect") {
		spt_word = "bëfrEkt";
		ipa_word = "bəfʀ<strong><u>e</u></strong>kt";
	}
	else if (word == "befrects") {
		spt_word = "bëfrEkts";
		ipa_word = "bəfʀ<strong><u>e</u></strong>kts";
	}
	else if (word == "befrex") {
		spt_word = "bëfrEks";
		ipa_word = "bəfʀ<strong><u>e</u></strong>ks";
	}
	else if (word == "beghsses") {
		spt_word = "bëgsEs";
		ipa_word = "bəgs<strong><u>e</u></strong>s";
	}
	else if (word == "bellzebub") {
		spt_word = "beldzëbUb";
		ipa_word = "beldzəb<strong><u>u</u></strong>b";
	}
	else if (word == "bemild") {
		spt_word = "bëmIld";
		ipa_word = "bəm<strong><u>i</u></strong>ld";
	}
	else if (word == "bemilds") {
		spt_word = "bëmIldz";
		ipa_word = "bəm<strong><u>i</u></strong>ldz";
	}
	else if (word == "bemils") {
		spt_word = "bëmIls";
		ipa_word = "bəm<strong><u>i</u></strong>ls";
	}
	else if (word == "bepelp") {
		spt_word = "bëpElp";
		ipa_word = "bəp<strong><u>e</u></strong>lp";
	}
	else if (word == "bepelps") {
		spt_word = "bëpElps";
		ipa_word = "bəp<strong><u>e</u></strong>lps";
	}
	else if (word == "beprement") {
		spt_word = "bëprEmënt";
		ipa_word = "bəpʀ<strong><u>e</u></strong>mənt";
	}
	else if (word == "beprems") {
		spt_word = "bëprEms";
		ipa_word = "bəpʀ<strong><u>e</u></strong>ms";
	}
	else if (word == "bepremt") {
		spt_word = "bëprEmt";
		ipa_word = "bəpʀ<strong><u>e</u></strong>mt";
	}
	else if (word == "berect") {
		spt_word = "bërEkt";
		ipa_word = "bəʀ<strong><u>e</u></strong>kt";
	}
	else if (word == "bergwntia") {
		spt_word = "bErguntya";
		ipa_word = "b<strong><u>e</u></strong>ʁgʊntja";
	}
	else if (word == "bergwntias") {
		spt_word = "bErguntyas";
		ipa_word = "b<strong><u>e</u></strong>ʁgʊntjas";
	}
	else if (word == "birmingham") {
		spt_word = "bËrmingëm";
		ipa_word = "b<strong><u>ɜ</u></strong>ʁmɪŋəm";
	}
	else if (word == "birminghams") {
		spt_word = "bËrmingëms";
		ipa_word = "b<strong><u>ɜ</u></strong>ʁmɪŋəms";
	}
	else if (word == "beursindex") {
		spt_word = "bÖrsindëks";
		ipa_word = "b<strong><u>ø</u></strong>ʁsindəks";
	}
	else if (word == "bevid") {
		spt_word = "bëvId";
		ipa_word = "bəv<strong><u>i</u></strong>d";
	}
	else if (word == "bevids") {
		spt_word = "bëvIdz";
		ipa_word = "bəv<strong><u>i</u></strong>dz";
	}
	else if (word == "bevidt") {
		spt_word = "bëvIdt";
		ipa_word = "bəv<strong><u>i</u></strong>dt";
	}
	else if (word == "bevis") {
		spt_word = "bëvIs";
		ipa_word = "bəv<strong><u>i</u></strong>s";
	}
	else if (word == "bingen") {
		spt_word = "bIngën";
		ipa_word = "b<strong><u>i</u></strong>ngən";
	}
	else if (word == "bip") {
		spt_word = "be i pe";
		ipa_word = "be i pe";
	}
	else if (word == "boston") {
		spt_word = "bOstën";
		ipa_word = "b<strong><u>ɔ</u></strong>stən";
	}
	else if (word == "bostons") {
		spt_word = "bOstëns";
		ipa_word = "b<strong><u>ɔ</u></strong>stəns";
	}
	else if (word == "budapest") {
		spt_word = "bUdapäct";
		ipa_word = "b<strong><u>u</u></strong>dɐpɛʃt";
	}
	else if (word == "budapests") {
		spt_word = "bUdapäcts";
		ipa_word = "b<strong><u>u</u></strong>dɐpɛʃts";
	}
	else if (word == "c") {
		spt_word = "tse";
		ipa_word = "t͡se";
	}
	else if (word == "canada") {
		spt_word = "kAnada";
		ipa_word = "k<strong><u>a</u></strong>nɐdɐ";
	}
	else if (word == "canadas") {
		spt_word = "kAnadas";
		ipa_word = "k<strong><u>a</u></strong>nɐdɐs";
	}
	else if (word == "circumven") {
		spt_word = "tsirkumvEn";
		ipa_word = "t͡siʁkumv<strong><u>e</u></strong>n";
	}
	else if (word == "circumvens") {
		spt_word = "tsirkumvEns";
		ipa_word = "t͡siʁkumv<strong><u>e</u></strong>ns";
	}
	else if (word == "circumvent") {
		spt_word = "tsirkumvEnt";
		ipa_word = "t͡siʁkumv<strong><u>e</u></strong>nt";
	}
	else if (word == "coincid") {
		spt_word = "koyntsId";
		ipa_word = "koɪ̯nt͡s<strong><u>i</u></strong>d";
	}
	else if (word == "coincids") {
		spt_word = "koyntsIdz";
		ipa_word = "koɪ̯nt͡s<strong><u>i</u></strong>dz";
	}
	else if (word == "coincidt") {
		spt_word = "koyntsIdt";
		ipa_word = "koɪ̯nt͡s<strong><u>i</u></strong>dt";
	}
	else if (word == "coincis") {
		spt_word = "koyntsIs";
		ipa_word = "koɪ̯nt͡s<strong><u>i</u></strong>s";
	}
	else if (word == "collecs") {
		spt_word = "kolEks";
		ipa_word = "kol<strong><u>e</u></strong>ks";
	}
	else if (word == "collect") {
		spt_word = "kolEkt";
		ipa_word = "kol<strong><u>e</u></strong>kt";
	}
	else if (word == "colleg") {
		spt_word = "kolEg";
		ipa_word = "kol<strong><u>e</u></strong>g";
	}
    else if (word == "collid") {
		spt_word = "kolId";
		ipa_word = "kol<strong><u>i</u></strong>d";
	}
    else if (word == "collids") {
		spt_word = "kolIdz";
		ipa_word = "kol<strong><u>i</u></strong>dz";
	}
    else if (word == "collidt") {
		spt_word = "kolIdt";
		ipa_word = "kol<strong><u>i</u></strong>dt";
	}
	else if (word == "collis") {
		spt_word = "kolIs";
		ipa_word = "kol<strong><u>i</u></strong>s";
	}
	else if (word == "complement") {
		spt_word = "komplEmënt";
		ipa_word = "kompl<strong><u>e</u></strong>mənt";
	}
	else if (word == "complements") {
		spt_word = "komplEmënts";
		ipa_word = "kompl<strong><u>e</u></strong>mənts";
	}
	else if (word == "compliment") {
		spt_word = "komplImënt";
		ipa_word = "kompl<strong><u>i</u></strong>mənt";
	}
	else if (word == "compliments") {
		spt_word = "komplImënts";
		ipa_word = "kompl<strong><u>i</u></strong>mənts";
	}
	else if (word == "comprehend") {
		spt_word = "komprëhEnd";
		ipa_word = "kompʀəh<strong><u>e</u></strong>nd";
	}
	else if (word == "comprehends") {
		spt_word = "komprëhEnds";
		ipa_word = "kompʀəh<strong><u>e</u></strong>nds";
	}
	else if (word == "comprehendt") {
		spt_word = "komprëhEndt";
		ipa_word = "kompʀəh<strong><u>e</u></strong>ndt";
	}
	else if (word == "comprehens") {
		spt_word = "komprëhEns";
		ipa_word = "kompʀəh<strong><u>e</u></strong>ns";
	}
	else if (word == "comprems") {
		spt_word = "komprEms";
		ipa_word = "kompʀ<strong><u>e</u></strong>ms";
	}
	else if (word == "compremt") {
		spt_word = "komprEmt";
		ipa_word = "kompʀ<strong><u>e</u></strong>mt";
	}
	else if (word == "comprement") {
		spt_word = "komprEmënt";
		ipa_word = "kompʀ<strong><u>e</u></strong>mənt";
	}
	else if (word == "compris") {
		spt_word = "komprIs";
		ipa_word = "kompʀ<strong><u>i</u></strong>s";
	}
	else if (word == "concept") {
		spt_word = "kon(t)sEpt";
		ipa_word = "kont͡s<strong><u>e</u></strong>pt";
	}
	else if (word == "concepts") {
		spt_word = "kon(t)sEpts";
		ipa_word = "kont͡s<strong><u>e</u></strong>pts";
	}
	else if (word == "concern") {
		spt_word = "kontsErn";
		ipa_word = "kont͡s<strong><u>e</u></strong>ʁn";
	}
	else if (word == "concerns") {
		spt_word = "kontsErns";
		ipa_word = "kont͡s<strong><u>e</u></strong>ʁns";
	}
	else if (word == "conclus") {
		spt_word = "konklUs";
		ipa_word = "konkl<strong><u>u</u></strong>s";
	}
	else if (word == "concil") {
		spt_word = "kontsIl";
		ipa_word = "kont͡s<strong><u>i</u></strong>l";
	}
	else if (word == "concils") {
		spt_word = "kontsIls";
		ipa_word = "kont͡s<strong><u>i</u></strong>ls";
	}
	else if (word == "condiment") {
		spt_word = "kondImënt";
		ipa_word = "kond<strong><u>i</u></strong>mənt";
	}
	else if (word == "condiments") {
		spt_word = "kondImënts";
		ipa_word = "kond<strong><u>i</u></strong>mənts";
	}
	else if (word == "confer") {
		spt_word = "konfEr";
		ipa_word = "konf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "confers") {
		spt_word = "konfErs";
		ipa_word = "konf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "confert") {
		spt_word = "konfErt";
		ipa_word = "konf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "conflict") {
		spt_word = "konflIkt";
		ipa_word = "konfl<strong><u>i</u></strong>kt";
	}
	else if (word == "conflicts") {
		spt_word = "konflIkts";
		ipa_word = "konfl<strong><u>i</u></strong>kts";
	}
	else if (word == "confus") {
		spt_word = "konfUs";
		ipa_word = "konf<strong><u>u</u></strong>s";
	}
	else if (word == "connect") {
		spt_word = "konEkt";
		ipa_word = "kon<strong><u>e</u></strong>kt";
	}
	else if (word == "connects") {
		spt_word = "konEkts";
		ipa_word = "kon<strong><u>e</u></strong>kts";
	}
	else if (word == "connecticut") {
		spt_word = "kënÄtikët";
		ipa_word = "kən<strong><u>ɛ</u></strong>tɪkət";
	}
	else if (word == "connecticuts") {
		spt_word = "kënÄtikëts";
		ipa_word = "kən<strong><u>ɛ</u></strong>tɪkəts";
	}
	else if (word == "connex") {
		spt_word = "konEks";
		ipa_word = "kon<strong><u>e</u></strong>ks";
	}
	else if (word == "contradic") {
		spt_word = "kontradIk";
		ipa_word = "kontʀɐd<strong><u>i</u></strong>k";
	}
	else if (word == "contradics") {
		spt_word = "kontradIks";
		ipa_word = "kontʀɐd<strong><u>i</u></strong>ks";
	}
	else if (word == "contradict") {
		spt_word = "kontradIkt";
		ipa_word = "kontʀɐd<strong><u>i</u></strong>kt";
	}
	else if (word == "contraven") {
		spt_word = "kontravEn";
		ipa_word = "kontʀɐv<strong><u>e</u></strong>n";
	}
	else if (word == "contravens") {
		spt_word = "kontravEns";
		ipa_word = "kontʀɐv<strong><u>e</u></strong>ns";
	}
	else if (word == "contravent") {
		spt_word = "kontravEnt";
		ipa_word = "kontʀɐv<strong><u>e</u></strong>nt";
	}
	else if (word == "controvers") {
		spt_word = "kontrovErs";
		ipa_word = "kontʀov<strong><u>e</u></strong>ʁs";
	}
	else if (word == "contus") {
		spt_word = "kontUs";
		ipa_word = "kont<strong><u>u</u></strong>s";
	}
	else if (word == "correcs") {
		spt_word = "korrEks";
		ipa_word = "kor<strong><u>e</u></strong>ks";
	}
	else if (word == "correct") {
		spt_word = "korrEkt";
		ipa_word = "kor<strong><u>e</u></strong>kt";
	}
	else if (word == "correg") {
		spt_word = "korrEg";
		ipa_word = "kor<strong><u>e</u></strong>g";
	}
	else if (word == "d") {
		spt_word = "de";
		ipa_word = "de";
	}
	else if (word == "dakruwent") {
		spt_word = "dAkrüwënt";
		ipa_word = "d<strong><u>a</u></strong>kʀuwənt";
	}
	else if (word == "decent") {
		spt_word = "dëtsEnt";
		ipa_word = "dət͡s<strong><u>e</u></strong>nt";
	}
	else if (word == "decep") {
		spt_word = "dëtsEp";
		ipa_word = "dət͡s<strong><u>e</u></strong>p";
	}
	else if (word == "deceps") {
		spt_word = "dëtsEps";
		ipa_word = "dət͡s<strong><u>e</u></strong>ps";
	}
	else if (word == "decept") {
		spt_word = "dëtsEpt";
		ipa_word = "dət͡s<strong><u>e</u></strong>pt";
	}
	else if (word == "decid") {
		spt_word = "dëtsId";
		ipa_word = "dət͡s<strong><u>i</u></strong>d";
	}
	else if (word == "decids") {
		spt_word = "dëtsIdz";
		ipa_word = "dət͡s<strong><u>i</u></strong>dz";
	}
	else if (word == "decidt") {
		spt_word = "dëtsIdt";
		ipa_word = "dət͡s<strong><u>i</u></strong>dt";
	}
	else if (word == "decis") {
		spt_word = "dëtsIs";
		ipa_word = "dət͡s<strong><u>i</u></strong>s";
	}
	else if (word == "decret") {
		spt_word = "dëkrEt";
		ipa_word = "dəkʀ<strong><u>e</u></strong>t";
	}
	else if (word == "decrets") {
		spt_word = "dëkrEts";
		ipa_word = "dəkʀ<strong><u>e</u></strong>ts";
	}
	else if (word == "defect") {
		spt_word = "dëfEkt";
		ipa_word = "dəf<strong><u>e</u></strong>kt";
	}
	else if (word == "defects") {
		spt_word = "dëfEkts";
		ipa_word = "dəf<strong><u>e</u></strong>kts";
	}
	else if (word == "defend") {
		spt_word = "dëfEnd";
		ipa_word = "dəf<strong><u>e</u></strong>nd";
	}
	else if (word == "defends") {
		spt_word = "dëfEnds";
		ipa_word = "dəf<strong><u>e</u></strong>nds";
	}
	else if (word == "defendt") {
		spt_word = "dëfEndt";
		ipa_word = "dəf<strong><u>e</u></strong>ndt";
	}
	else if (word == "defens") {
		spt_word = "dëfEns";
		ipa_word = "dəf<strong><u>e</u></strong>ns";
	}
	else if (word == "defer") {
		spt_word = "dëfEr";
		ipa_word = "dəf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "defers") {
		spt_word = "dëfErs";
		ipa_word = "dəf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "defert") {
		spt_word = "dëfErt";
		ipa_word = "dəf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "deflecs") {
		spt_word = "dëflEks";
		ipa_word = "dəfl<strong><u>e</u></strong>ks";
	}
	else if (word == "deflect") {
		spt_word = "dëflEkt";
		ipa_word = "dəfl<strong><u>e</u></strong>kt";
	}
	else if (word == "defleg") {
		spt_word = "dëflEg";
		ipa_word = "dəfl<strong><u>e</u></strong>g";
	}
	else if (word == "dement") {
		spt_word = "dëmEnt";
		ipa_word = "dəm<strong><u>e</u></strong>nt";
	}
	else if (word == "dements") {
		spt_word = "dëmEnts";
		ipa_word = "dəm<strong><u>e</u></strong>nts";
	}
	else if (word == "depend") {
		spt_word = "dëpEnd";
		ipa_word = "dəp<strong><u>e</u></strong>nd";
	}
	else if (word == "depends") {
		spt_word = "dëpEndz";
		ipa_word = "dəp<strong><u>e</u></strong>ndz";
	}
	else if (word == "depens") {
		spt_word = "dëpEns";
		ipa_word = "dəp<strong><u>e</u></strong>ns";
	}
	else if (word == "derid") {
		spt_word = "dërId";
		ipa_word = "dəʀ<strong><u>i</u></strong>d";
	}
	else if (word == "derids") {
		spt_word = "dërIdz";
		ipa_word = "dəʀ<strong><u>i</u></strong>dz";
	}
	else if (word == "deridt") {
		spt_word = "dërIdt";
		ipa_word = "dəʀ<strong><u>i</u></strong>dt";
	}
	else if (word == "deris") {
		spt_word = "dërIs";
		ipa_word = "dəʀ<strong><u>i</u></strong>s";
	}
	else if (word == "desaddic") {
		spt_word = "dëzadIk";
		ipa_word = "dəzad<strong><u>i</u></strong>k";
	}
	else if (word == "desaddics") {
		spt_word = "dëzadIks";
		ipa_word = "dəzad<strong><u>i</u></strong>ks";
	}
	else if (word == "desaddict") {
		spt_word = "dëzadIkt";
		ipa_word = "dəzad<strong><u>i</u></strong>kt";
	}
	else if (word == "descend") {
		spt_word = "dësEnd";
		ipa_word = "dəs<strong><u>e</u></strong>nd";
	}
	else if (word == "descends") {
		spt_word = "dësEndz";
		ipa_word = "dəs<strong><u>e</u></strong>ndz";
	}
	else if (word == "descens") {
		spt_word = "dësEns";
		ipa_word = "dəs<strong><u>e</u></strong>ns";
	}
	else if (word == "describ") {
		spt_word = "dëskrIb";
		ipa_word = "dəskʀ<strong><u>i</u></strong>b";
	}
	else if (word == "descrips") {
		spt_word = "dëskrIps";
		ipa_word = "dəskʀ<strong><u>i</u></strong>ps";
	}
	else if (word == "descript") {
		spt_word = "dëskrIpt";
		ipa_word = "dəskʀ<strong><u>i</u></strong>pt";
	}
	else if (word == "deser") {
		spt_word = "dëzEr";
		ipa_word = "dəz<strong><u>e</u></strong>ʁ";
	}
	else if (word == "desers") {
		spt_word = "dëzErs";
		ipa_word = "dəz<strong><u>e</u></strong>ʁs";
	}
	else if (word == "desert") {
		spt_word = "dëzErt";
		ipa_word = "dəz<strong><u>e</u></strong>ʁt";
	}
	else if (word == "deserts") {
		spt_word = "dëzErts";
		ipa_word = "dəz<strong><u>e</u></strong>ʁts";
	}
	else if (word == "desmemberment") {
		spt_word = "dësmEmbërmënt";
		ipa_word = "dəsm<strong><u>e</u></strong>mbəʁmənt";
	}
	else if (word == "desmemberments") {
		spt_word = "dësmEmbërmënts";
		ipa_word = "dəsm<strong><u>e</u></strong>mbəʁmənts";
	}
	else if (word == "detecs") {
		spt_word = "dëtEks";
		ipa_word = "dət<strong><u>e</u></strong>ks";
	}
	else if (word == "detect") {
		spt_word = "dëtEkt";
		ipa_word = "dət<strong><u>e</u></strong>kt";
	}
	else if (word == "deteg") {
		spt_word = "dëtEg";
		ipa_word = "dət<strong><u>e</u></strong>g";
	}
	else if (word == "deten") {
		spt_word = "dëtEn";
		ipa_word = "dət<strong><u>e</u></strong>n";
	}
	else if (word == "detens") {
		spt_word = "dëtEns";
		ipa_word = "dət<strong><u>e</u></strong>ns";
	}
	else if (word == "detent") {
		spt_word = "dëtEnt";
		ipa_word = "dət<strong><u>e</u></strong>nt";
	}
	else if (word == "detriment") {
		spt_word = "dëtrImënt";
		ipa_word = "dətʀ<strong><u>i</u></strong>mənt";
	}
	else if (word == "detriments") {
		spt_word = "dëtrImënts";
		ipa_word = "dətʀ<strong><u>i</u></strong>mənts";
	}
	else if (word == "differ") {
		spt_word = "difEr";
		ipa_word = "dif<strong><u>e</u></strong>ʁ";
	}
	else if (word == "differs") {
		spt_word = "difErs";
		ipa_word = "dif<strong><u>e</u></strong>ʁs";
	}
	else if (word == "differt") {
		spt_word = "difErt";
		ipa_word = "dif<strong><u>e</u></strong>ʁt";
	}
	else if (word == "digest") {
		spt_word = "didjEst";
		ipa_word = "did͡ʒ<strong><u>e</u></strong>st";
	}
	else if (word == "digests") {
		spt_word = "didjEsts";
		ipa_word = "did͡ʒ<strong><u>e</u></strong>sts";
	}
	else if (word == "direcs") {
		spt_word = "dirEks";
		ipa_word = "diʀ<strong><u>e</u></strong>ks";
	}
	else if (word == "direct") {
		spt_word = "dirEkt";
		ipa_word = "diʀ<strong><u>e</u></strong>kt";
	}
	else if (word == "directs") {
		spt_word = "dirEkts";
		ipa_word = "diʀ<strong><u>e</u></strong>kts";
	}
	else if (word == "direg") {
		spt_word = "dirEg";
		ipa_word = "diʀ<strong><u>e</u></strong>g";
	}
	else if (word == "discern") {
		spt_word = "disErn";
		ipa_word = "dis<strong><u>e</u></strong>ʁn";
	}
	else if (word == "discerns") {
		spt_word = "disErns";
		ipa_word = "dis<strong><u>e</u></strong>ʁns";
	}
	else if (word == "discernt") {
		spt_word = "disErnt";
		ipa_word = "dis<strong><u>e</u></strong>ʁnt";
	}
	else if (word == "disrespex") {
		spt_word = "disrëspEks";
		ipa_word = "disʀəsp<strong><u>e</u></strong>ks";
	}
	else if (word == "dissecs") {
		spt_word = "disEks";
		ipa_word = "dis<strong><u>e</u></strong>ks";
	}
	else if (word == "dissect") {
		spt_word = "disEkt";
		ipa_word = "dis<strong><u>e</u></strong>kt";
	}
	else if (word == "disseg") {
		spt_word = "disEg";
		ipa_word = "dis<strong><u>e</u></strong>g";
	}
	else if (word == "dissuas") {
		spt_word = "diswAs";
		ipa_word = "disw<strong><u>a</u></strong>s";
	}
	else if (word == "distincs") {
		spt_word = "distInks";
		ipa_word = "dist<strong><u>i</u></strong>nks";
	}
	else if (word == "distinct") {
		spt_word = "distInkt";
		ipa_word = "dist<strong><u>i</u></strong>nkt";
	}
	else if (word == "disting") {
		spt_word = "distIng";
		ipa_word = "dist<strong><u>i</u></strong>ŋ";
	}
	else if (word == "distule") {
		spt_word = "distÜl";
		ipa_word = "dist<strong><u>y</u></strong>l";
	}
	else if (word == "distules") {
		spt_word = "distÜls";
		ipa_word = "dist<strong><u>y</u></strong>ls";
	}
	else if (word == "distulet") {
		spt_word = "distÜlt";
		ipa_word = "dist<strong><u>y</u></strong>lt";
	}
	else if (word == "divers") {
		spt_word = "divErs";
		ipa_word = "div<strong><u>e</u></strong>ʁs";
	}
	else if (word == "divid") {
		spt_word = "divId";
		ipa_word = "div<strong><u>i</u></strong>d";
	}
	else if (word == "divids") {
		spt_word = "divIdz";
		ipa_word = "div<strong><u>i</u></strong>dz";
	}
	else if (word == "dividt") {
		spt_word = "divIdt";
		ipa_word = "div<strong><u>i</u></strong>dt";
	}
	else if (word == "divis") {
		spt_word = "divIs";
		ipa_word = "div<strong><u>i</u></strong>s";
	}
	else if (word == "diwid") {
		spt_word = "diwId";
		ipa_word = "diw<strong><u>i</u></strong>d";
	}
	else if (word == "dna") {
		spt_word = "de en a";
		ipa_word = "de en a";
	}
	else if (word == "dusrig") {
		spt_word = "dusrIg";
		ipa_word = "dusʀ<strong><u>i</u></strong>g";
	}
	else if (word == "ecgs") {
		spt_word = "e tse dje es";
		ipa_word = "e t͡se d͡ʒe es";
	}
	else if (word == "elect") {
		spt_word = "elEkt";
		ipa_word = "el<strong><u>e</u></strong>kt";
	}
	else if (word == "elecs") {
		spt_word = "elEks";
		ipa_word = "el<strong><u>e</u></strong>ks";
	}
	else if (word == "embras") {
		spt_word = "embrAs";
		ipa_word = "embʀ<strong><u>a</u></strong>s";
	}
	else if (word == "eleg") {
		spt_word = "elEg";
		ipa_word = "el<strong><u>e</u></strong>g";
	}
	else if (word == "emercs") {
		spt_word = "emErks";
		ipa_word = "em<strong><u>e</u></strong>ʁks";
	}
	else if (word == "emerg") {
		spt_word = "emErg";
		ipa_word = "em<strong><u>e</u></strong>ʁg";
	}
	else if (word == "enderghend") {
		spt_word = "endërgEnd";
		ipa_word = "endəʁg<strong><u>e</u></strong>nd";
	}
	else if (word == "enderghends") {
		spt_word = "endërgEndz";
		ipa_word = "endəʁg<strong><u>e</u></strong>ndz";
	}
	else if (word == "enderghens") {
		spt_word = "endërgEns";
		ipa_word = "endəʁg<strong><u>e</u></strong>ns";
	}
	else if (word == "endermercs") {
		spt_word = "endërmErks";
		ipa_word = "endəʁm<strong><u>e</u></strong>ʁks";
	}
	else if (word == "endermerg") {
		spt_word = "endërmErg";
		ipa_word = "endəʁm<strong><u>e</u></strong>ʁg";
	}
	else if (word == "endermers") {
		spt_word = "endërmErs";
		ipa_word = "endəʁm<strong><u>e</u></strong>ʁs";
	}
	else if (word == "endu") {
		spt_word = "endU";
		ipa_word = "end<strong><u>u</u></strong>";
	}
	else if (word == "endum") {
		spt_word = "endUm";
		ipa_word = "end<strong><u>u</u></strong>m";
	}
	else if (word == "endus") {
		spt_word = "endUs";
		ipa_word = "end<strong><u>u</u></strong>s";
	}
	else if (word == "enebghir") {
		spt_word = "Enëbgir";
		ipa_word = "<strong><u>e</u></strong>nəbgiʁ";
	}
	else if (word == "engep") {
		spt_word = "endjEp";
		ipa_word = "end͡ʒ<strong><u>e</u></strong>p";
	}
	else if (word == "engeps") {
		spt_word = "endjEps";
		ipa_word = "end͡ʒ<strong><u>e</u></strong>ps";
	}
	else if (word == "engept") {
		spt_word = "endjEpt";
		ipa_word = "end͡ʒ<strong><u>e</u></strong>pt";
	}
	else if (word == "england") {
		spt_word = "England";
		ipa_word = "<strong><u>e</u></strong>ngland";
	}
	else if (word == "englands") {
		spt_word = "Englandz";
		ipa_word = "<strong><u>e</u></strong>nglandz";
	}
	else if (word == "engweu") {
		spt_word = "engwÖ";
		ipa_word = "eng<strong><u>ø</u></strong>";
	}
	else if (word == "engweus") {
		spt_word = "engwÖs";
		ipa_word = "eng<strong><u>ø</u></strong>s";
	}
	else if (word == "enkrew") {
		spt_word = "enkrEw";
		ipa_word = "eŋkʀ<strong><u>e</u></strong>ʊ̯";
	}
	else if (word == "enkrews") {
		spt_word = "enkrEws";
		ipa_word = "eŋkʀ<strong><u>e</u></strong>ʊ̯s";
	}
	else if (word == "entrepris") {
		spt_word = "entrëprIs";
		ipa_word = "entʀəpʀ<strong><u>i</u></strong>s";
	}
	else if (word == "eros") { // Prev participle ios verb "erod"
		spt_word = "Eros <sup>(sei tod est id proper nam)</sup> / erOs <sup>(sei tod est id prev participle ex \"erod\")</sup>";
		ipa_word = "<strong><u>e</u></strong>ʀos <sup>(sei tod est id proper nam)</sup> / eʀ<strong><u>o</u></strong>s <sup>(sei tod est id prev participle ex \"erod\")</sup>";
	}
	else if (word == "establishment") {
		spt_word = "estAblixmënt";
		ipa_word = "est<strong><u>a</u></strong>bliçmənt";
	}
	else if (word == "establishments") {
		spt_word = "estAblixmënts";
		ipa_word = "est<strong><u>a</u></strong>bliçmənts";
	}
	else if (word == "etc") {
		spt_word = "etsëtEra";
		ipa_word = "et͡sət<strong><u>e</u></strong>ʀɐ";
	}
	else if (word == "eu") {
		spt_word = "e u";
		ipa_word = "e u";
	}
	else if (word == "evas") {
		spt_word = "evAs";
		ipa_word = "ev<strong><u>a</u></strong>s";
	}
	else if (word == "exclus") {
		spt_word = "eksklUs";
		ipa_word = "ekskl<strong><u>u</u></strong>s";
	}
	else if (word == "exist") {
		spt_word = "eksIst";
		ipa_word = "eks<strong><u>i</u></strong>st";
	}
	else if (word == "exists") {
		spt_word = "eksIsts";
		ipa_word = "eks<strong><u>i</u></strong>sts";
	}
	else if (word == "exprems") {
		spt_word = "eksprEms";
		ipa_word = "ekspʀ<strong><u>e</u></strong>ms";
	}
	else if (word == "expremt") {
		spt_word = "eksprEmt";
		ipa_word = "ekspʀ<strong><u>e</u></strong>mt";
	}
	else if (word == "exprement") {
		spt_word = "eksprEmët";
		ipa_word = "ekspʀ<strong><u>e</u></strong>mənt";
	}
	else if (word == "extend") {
		spt_word = "ekstEnd";
		ipa_word = "ekst<strong><u>e</u></strong>nd";
	}
	else if (word == "extends") {
		spt_word = "ekstEndz";
		ipa_word = "ekst<strong><u>e</u></strong>ndz";
	}
	else if (word == "extens") {
		spt_word = "ekstEns";
		ipa_word = "ekst<strong><u>e</u></strong>ns";
	}
	else if (word == "extrovers") {
		spt_word = "ekstrovErs";
		ipa_word = "ekstʀov<strong><u>e</u></strong>ʁs";
	}
	else if (word == "extus") {
		spt_word = "ekstUs";
		ipa_word = "ekst<strong><u>u</u></strong>s";
	}
	else if (word == "f") {
		spt_word = "ef";
		ipa_word = "ef";
	}
	else if (word == "faq") {
		spt_word = "ef a ku";
		ipa_word = "ef a ku";
	}
	else if (word == "feelik") {
		spt_word = "f<strong><u>e</u></strong>əlik";
		ipa_word = "fEëlik";
	}
	else if (word == "feeliks") {
		spt_word = "f<strong><u>e</u></strong>əliks";
		ipa_word = "fEëliks";
	}
	else if (word == "fingherstus") {
		spt_word = "fingërstUs";
		ipa_word = "fiŋgəʁst<strong><u>u</u></strong>s";
	}
	else if (word == "florida") {
		spt_word = "flOrida";
		ipa_word = "fl<strong><u>ɔ</u></strong>ʀidɐ";
	}
	else if (word == "floridas") {
		spt_word = "flOridas";
		ipa_word = "fl<strong><u>ɔ</u></strong>ʀidɐs";
	}
	else if (word == "forest") {
		spt_word = "forEst";
		ipa_word = "foʀ<strong><u>e</u></strong>st";
	}
	else if (word == "forests") {
		spt_word = "forEsts";
		ipa_word = "foʀ<strong><u>e</u></strong>sts";
	}
	else if (word == "fuego") {
		spt_word = "fwEgo";
		ipa_word = "fw<strong><u>e</u></strong>go";
	}
	else if (word == "g") {
		spt_word = "dje";
		ipa_word = "d͡ʒe";
	}
	else if (word == "h") {
		spt_word = "hatc";
		ipa_word = "hat͡ʃ";
	}
	else if (word == "hamburg") {
		spt_word = "hAmburk";
		ipa_word = "h<strong><u>a</u></strong>mbʊʁk";
	}
	else if (word == "hamburgs") {
		spt_word = "hAmburks";
		ipa_word = "h<strong><u>a</u></strong>mbʊʁks";
	}
	else if (word == "iawos") {
		spt_word = "yawOs";
		ipa_word = "jɐw<strong><u>o</u></strong>s";
	}
	else if (word == "illus") {
		spt_word = "ilUs";
		ipa_word = "il<strong><u>u</u></strong>s";
	}
	else if (word == "immix") {
		spt_word = "imIks";
		ipa_word = "im<strong><u>i</u></strong>ks";
	}
	else if (word == "immixs") {
		spt_word = "imIks";
		ipa_word = "im<strong><u>i</u></strong>ks";
	}
	else if (word == "immixt") {
		spt_word = "imIkst";
		ipa_word = "im<strong><u>i</u></strong>kst";
	}
	else if (word == "impediment") {
		spt_word = "impedImënt";
		ipa_word = "impəd<strong><u>i</u></strong>mənt";
	}
	else if (word == "impediments") {
		spt_word = "impedImënts";
		ipa_word = "impəd<strong><u>i</u></strong>mənts";
	}
	else if (word == "imprement") {
		spt_word = "imprEmënt";
		ipa_word = "impʀ<strong><u>e</u></strong>mənt";
	}
	else if (word == "imprems") {
		spt_word = "imprEms";
		ipa_word = "impʀ<strong><u>e</u></strong>s";
	}
	else if (word == "impremt") {
		spt_word = "imprEmt";
		ipa_word = "impʀ<strong><u>e</u></strong>t";
	}
	else if (word == "incel") {
		spt_word = "intsEl";
		ipa_word = "int͡s<strong><u>e</u></strong>l";
	}
	else if (word == "incels") {
		spt_word = "intsEls";
		ipa_word = "int͡s<strong><u>e</u></strong>ls";
	}
	else if (word == "incest") {
		spt_word = "intsEst";
		ipa_word = "int͡s<strong><u>e</u></strong>st";
	}
	else if (word == "incests") {
		spt_word = "intsEsts";
		ipa_word = "int͡s<strong><u>e</u></strong>sts";
	}
	else if (word == "incid") {
		spt_word = "intsId";
		ipa_word = "int͡s<strong><u>i</u></strong>d";
	}
	else if (word == "incids") {
		spt_word = "intsIdz";
		ipa_word = "int͡s<strong><u>i</u></strong>dz";
	}
	else if (word == "incidt") {
		spt_word = "intsIdt";
		ipa_word = "int͡s<strong><u>i</u></strong>dt";
	}
	else if (word == "incis") {
		spt_word = "intsIs";
		ipa_word = "int͡s<strong><u>i</u></strong>s";
	}
	else if (word == "inclus") {
		spt_word = "inklUs";
		ipa_word = "inkl<strong><u>u</u></strong>s";
	}
	else if (word == "index") {
		spt_word = "indEks";
		ipa_word = "ind<strong><u>e</u></strong>ks";
	}
	else if (word == "indirect") {
		spt_word = "indirEkt";
		ipa_word = "indiʀ<strong><u>e</u></strong>kt";
	}
	else if (word == "indirects") {
		spt_word = "indirEkts";
		ipa_word = "indiʀ<strong><u>e</u></strong>kts";
	}
	else if (word == "inept") {
		spt_word = "inEpt";
		ipa_word = "in<strong><u>e</u></strong>pt";
	}
	else if (word == "inepts") {
		spt_word = "inEpts";
		ipa_word = "in<strong><u>e</u></strong>pts";
	}
	else if (word == "inert") {
		spt_word = "inErt";
		ipa_word = "in<strong><u>e</u></strong>ʁt";
	}
		else if (word == "inerts") {
		spt_word = "inErts";
		ipa_word = "in<strong><u>e</u></strong>ʁts";
	}
	else if (word == "infec") {
		spt_word = "infEk";
		ipa_word = "inf<strong><u>e</u></strong>k";
	}
	else if (word == "infecs") {
		spt_word = "infEks";
		ipa_word = "inf<strong><u>e</u></strong>ks";
	}
	else if (word == "infect") {
		spt_word = "infEkt";
		ipa_word = "inf<strong><u>e</u></strong>kt";
	}
	else if (word == "infer") {
		spt_word = "infEr";
		ipa_word = "inf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "infers") {
		spt_word = "infErs";
		ipa_word = "inf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "infert") {
		spt_word = "infErt";
		ipa_word = "inf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "inflect") {
		spt_word = "inflEkt";
		ipa_word = "infl<strong><u>e</u></strong>kt";
	}
	else if (word == "inflects") {
		spt_word = "inflEkts";
		ipa_word = "infl<strong><u>e</u></strong>kts";
	}
	else if (word == "inflex") {
		spt_word = "inflEks";
		ipa_word = "infl<strong><u>e</u></strong>ks";
	}
	else if (word == "inflics") {
		spt_word = "inflIks";
		ipa_word = "infl<strong><u>i</u></strong>ks";
	}
	else if (word == "inflict") {
		spt_word = "inflIkt";
		ipa_word = "infl<strong><u>i</u></strong>kt";
	}
	else if (word == "inflig") {
		spt_word = "inflIg";
		ipa_word = "infl<strong><u>i</u></strong>g";
	}
	else if (word == "infreg") {
		spt_word = "infrEg";
		ipa_word = "infʀ<strong><u>e</u></strong>g";
	}
	else if (word == "infrecs") {
		spt_word = "infrEks";
		ipa_word = "infʀ<strong><u>e</u></strong>ks";
	}
	else if (word == "infus") {
		spt_word = "infUs";
		ipa_word = "inf<strong><u>u</u></strong>s";
	}
	else if (word == "ingest") {
		spt_word = "indjEst";
		ipa_word = "ind͡ʒ<strong><u>e</u></strong>st";
	}
	else if (word == "ingests") {
		spt_word = "indjEsts";
		ipa_word = "ind͡ʒ<strong><u>e</u></strong>sts";
	}
	else if (word == "injec") {
		spt_word = "injEk";
		ipa_word = "inʒ<strong><u>e</u></strong>k";
	}
	else if (word == "injecs") {
		spt_word = "injEks";
		ipa_word = "inʒ<strong><u>e</u></strong>ks";
	}
	else if (word == "inject") {
		spt_word = "injEkt";
		ipa_word = "inʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "insect") {
		spt_word = "insEkt";
		ipa_word = "ins<strong><u>e</u></strong>kt";
	}
	else if (word == "insects") {
		spt_word = "insEkts";
		ipa_word = "ins<strong><u>e</u></strong>kts";
	}
	else if (word == "inser") {
		spt_word = "insEr";
		ipa_word = "ins<strong><u>e</u></strong>ʁ";
	}
	else if (word == "insers") {
		spt_word = "insErs";
		ipa_word = "ins<strong><u>e</u></strong>ʁs";
	}
	else if (word == "insert") {
		spt_word = "insErt";
		ipa_word = "ins<strong><u>e</u></strong>ʁt";
	}
	else if (word == "insist") {
		spt_word = "insIst";
		ipa_word = "ins<strong><u>i</u></strong>st";
	}
	else if (word == "insists") {
		spt_word = "insIsts";
		ipa_word = "ins<strong><u>i</u></strong>sts";
	}
	else if (word == "instrument") {
		spt_word = "instrÜmënt";
		ipa_word = "instʀ<strong><u>y</u></strong>mənt";
	}
	else if (word == "instruments") {
		spt_word = "instrÜmënts";
		ipa_word = "instʀ<strong><u>y</u></strong>mənts";
	}
	else if (word == "intrus") {
		spt_word = "intrUs";
		ipa_word = "intʀ<strong><u>u</u></strong>s";
	}
	else if (word == "instus") {
		spt_word = "instUs";
		ipa_word = "inst<strong><u>u</u></strong>s";
	}
	else if (word == "insurrecs") {
		spt_word = "insurrEks";
		ipa_word = "insur<strong><u>e</u></strong>ks";
	}
	else if (word == "insurrect") {
		spt_word = "insurrEks";
		ipa_word = "insur<strong><u>e</u></strong>kt";
	}
	else if (word == "insurreg") {
		spt_word = "insurrEg";
		ipa_word = "insur<strong><u>e</u></strong>g";
	}
	else if (word == "intent") {
		spt_word = "intEnt";
		ipa_word = "int<strong><u>e</u></strong>nt";
	}
	else if (word == "intents") {
		spt_word = "intEnts";
		ipa_word = "int<strong><u>e</u></strong>nts";
	}
	else if (word == "interfer") {
		spt_word = "intërfEr";
		ipa_word = "intəʁf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "interfers") {
		spt_word = "intërfErs";
		ipa_word = "intəʁf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "interfert") {
		spt_word = "intërfErt";
		ipa_word = "intəʁf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "internet") {
		spt_word = "intërnEt";
		ipa_word = "intəʁn<strong><u>e</u></strong>t";
	}
	else if (word == "internets") {
		spt_word = "intërnEts";
		ipa_word = "intəʁn<strong><u>e</u></strong>ts";
	}
	else if (word == "interven") {
		spt_word = "intërvEn";
		ipa_word = "intəʁv<strong><u>e</u></strong>n";
	}
	else if (word == "intervens") {
		spt_word = "intërvEns";
		ipa_word = "intəʁv<strong><u>e</u></strong>ns";
	}
	else if (word == "intervent") {
		spt_word = "intërvEnt";
		ipa_word = "intəʁv<strong><u>e</u></strong>nt";
	}
	else if (word == "introvers") {
		spt_word = "introvErs";
		ipa_word = "intʀov<strong><u>e</u></strong>ʁs";
	}
	else if (word == "invent") {
		spt_word = "invEnt";
		ipa_word = "inv<strong><u>e</u></strong>nt";
	}
	else if (word == "invents") {
		spt_word = "invEnts";
		ipa_word = "inv<strong><u>e</u></strong>nts";
	}
	else if (word == "invas") {
		spt_word = "invAs";
		ipa_word = "inv<strong><u>a</u></strong>s";
	}
	else if (word == "invers") {
		spt_word = "invErs";
		ipa_word = "inv<strong><u>e</u></strong>ʁs";
	}
	else if (word == "invert") {
		spt_word = "invErt";
		ipa_word = "inv<strong><u>e</u></strong>ʁt";
	}
	else if (word == "inverts") {
		spt_word = "invErts";
		ipa_word = "inv<strong><u>e</u></strong>ʁts";
	}
	else if (word == "invest") {
		spt_word = "invEst";
		ipa_word = "inv<strong><u>e</u></strong>st";
	}
	else if (word == "invests") {
		spt_word = "invEsts";
		ipa_word = "inv<strong><u>e</u></strong>sts";
	}
	else if (word == "iowa") {
		spt_word = "Ayëwë";
		ipa_word = "<strong><u>a</u></strong>ɪ̯əwə";
	}
	else if (word == "iowas") {
		spt_word = "Ayëwës";
		ipa_word = "<strong><u>a</u></strong>ɪ̯əwəs";
	}
	else if (word == "izhar") {
		spt_word = "idz(h)Ar";
		ipa_word = "idz(h)<strong><u>a</u></strong>ʁ";
	}
	else if (word == "j") {
		spt_word = "jye";
		ipa_word = "ʒje";
	}
	else if (word == "jc") {
		spt_word = "jye tse";
		ipa_word = "ʒje t͡se";
	}
	else if (word == "jersey") {
		spt_word = "djËrzi";
		ipa_word = "dʒ<strong><u>ə</u></strong>ʁzi";
	}
	else if (word == "jerseys") {
		spt_word = "djËrzis";
		ipa_word = "dʒ<strong><u>ə</u></strong>ʁzis";
	}
	else if (word == "johannesburg") {
		spt_word = "djowhAnisbärg";
		ipa_word = "dʒoʊ̯h<strong><u>a</u></strong>nɪsbɜʁɡ";
	}
	else if (word == "johannesburgs") {
		spt_word = "djowhAnisbärgs";
		ipa_word = "dʒoʊ̯h<strong><u>a</u></strong>nɪsbɜʁɡs";
	}
	else if (word == "k") {
		spt_word = "ka";
		ipa_word = "ka";
	}
	else if (word == "kaapstad") {
		spt_word = "kA:pstad";
		ipa_word = "k<strong><u>a</u></strong>ːpstɐd";
	}
	else if (word == "kaapstads") {
		spt_word = "kA:pstadz";
		ipa_word = "k<strong><u>a</u></strong>ːpstɐdz";
	}
	else if (word == "kharkov") {
		spt_word = "qArkov";
		ipa_word = "x<strong><u>a</u></strong>ʁkov";
	}
	else if (word == "kharkovs") {
		spt_word = "qArkovs";
		ipa_word = "x<strong><u>a</u></strong>ʁkovs";
	}
	else if (word == "kiwi") {
		spt_word = "kiwI";
		ipa_word = "kiw<strong><u>i</u></strong>";
	}
	else if (word == "kiwis") {
		spt_word = "kiwIs";
		ipa_word = "kiw<strong><u>i</u></strong>s";
	}
	else if (word == "km") {
		spt_word = "ka em";
		ipa_word = "ka em";
	}
	else if (word == "kmehwent") {
		spt_word = "kmE:wënt";
		ipa_word = "km<strong><u>e</u></strong>ːwənt";
	}
	else if (word == "l") {
		spt_word = "el";
		ipa_word = "el";
	}
	else if (word == "london") {
		spt_word = "lOndon";
		ipa_word = "l<strong><u>o</u></strong>ndon";
	}
	else if (word == "londons") {
		spt_word = "lOndons";
		ipa_word = "l<strong><u>o</u></strong>ndons";
	}
	else if (word == "m") {
		spt_word = "em";
		ipa_word = "em";
	}
	else if (word == "massachusetts") {
		spt_word = "masëtcUsits";
		ipa_word = "mɐsət͡ʃ<strong><u>u</u></strong>ːsits";
	}
	else if (word == "madrid") {
		spt_word = "madrId";
		ipa_word = "mɐdʀ<strong><u>i</u></strong>d";
	}
	else if (word == "madrids") {
		spt_word = "madrIdz";
		ipa_word = "mɐdʀ<strong><u>i</u></strong>dz";
	}
	else if (word == "maine") {
		spt_word = "meyn";
		ipa_word = "meɪn";
	}
	else if (word == "maines") {
		spt_word = "meyns";
		ipa_word = "meɪns";
	}
	else if (word == "menscenrect") {
		spt_word = "mEnsënrëkt";
		ipa_word = "m<strong><u>e</u></strong>nsənʀəkt";
	}
	else if (word == "menscenrects") {
		spt_word = "mEnsënrëkts";
		ipa_word = "m<strong><u>e</u></strong>nsənʀəkts";
	}
	else if (word == "michigan") {
		spt_word = "mIcigën";
		ipa_word = "m<strong><u>i</u></strong>ʃiɡən";
	}
	else if (word == "michigans") {
		spt_word = "mIcigëns";
		ipa_word = "m<strong><u>i</u></strong>ʃiɡəns";
	}
	else if (word == "ministernconcil") {
		spt_word = "minIstërnkontsil";
		ipa_word = "min<strong><u>i</u></strong>stəʁnkont͡sil";
	}
	else if (word == "ministernconcils") {
		spt_word = "minIstërnkontsils";
		ipa_word = "min<strong><u>i</u></strong>stəʁnkont͡sils";
	}
	else if (word == "missouri") {
		spt_word = "mizU:ri";
		ipa_word = "miz<strong><u>u</u></strong>ːʀi";
	}
	else if (word == "missouris") {
		spt_word = "mizU:ris";
		ipa_word = "miz<strong><u>u</u></strong>ːʀis";
	}
	else if (word == "n") {
		spt_word = "en";
		ipa_word = "en";
	}
	else if (word == "negleg") {
		spt_word = "nëglEg";
		ipa_word = "nəgl<strong><u>e</u></strong>g";
	}
	else if (word == "neglecs") {
		spt_word = "nëglEks";
		ipa_word = "nəgl<strong><u>e</u></strong>ks";
	}
	else if (word == "neglect") {
		spt_word = "nëglEkt";
		ipa_word = "nəgl<strong><u>e</u></strong>kt";
	}
	else if (word == "nequer") {
		spt_word = "nëkEr";
		ipa_word = "nək<strong><u>e</u></strong>ʁ";
	}
	else if (word == "niebtreb") {
		spt_word = "nyebtrEb";
		ipa_word = "njebtʀ<strong><u>e</u></strong>b";
	}
	else if (word == "niebtrebs") {
		spt_word = "nyebtrEbs";
		ipa_word = "njebtʀ<strong><u>e</u></strong>bs";
	}
	else if (word == "niklas") {
		spt_word = "niklAs";
		ipa_word = "nikl<strong><u>a</u></strong>s";
	}
	else if (word == "nilent") {
		spt_word = "nilEnt";
		ipa_word = "nil<strong><u>e</u></strong>nt";
	}
	else if (word == "nilents") {
		spt_word = "nilEnts";
		ipa_word = "nil<strong><u>e</u></strong>nts";
	}
	else if (word == "niscrib") {
		spt_word = "niskrIb";
		ipa_word = "niskʀ<strong><u>i</u></strong>b";
	}
	else if (word == "niscrips") {
		spt_word = "niskrIps";
		ipa_word = "niskʀ<strong><u>i</u></strong>ps";
	}
	else if (word == "objec") {
		spt_word = "objEk";
		ipa_word = "obʒ<strong><u>e</u></strong>k";
	}
	else if (word == "objecs") {
		spt_word = "objEks";
		ipa_word = "obʒ<strong><u>e</u></strong>ks";
	}
	else if (word == "object") {
		spt_word = "objEkt";
		ipa_word = "obʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "objects") {
		spt_word = "objEkts";
		ipa_word = "obʒ<strong><u>e</u></strong>kts";
	}
	else if (word == "obten") {
		spt_word = "obtEn";
		ipa_word = "obt<strong><u>e</u></strong>n";
	}
	else if (word == "obtens") {
		spt_word = "obtEns";
		ipa_word = "obt<strong><u>e</u></strong>ns";
	}
	else if (word == "obtent") {
		spt_word = "obtEnt";
		ipa_word = "obt<strong><u>e</u></strong>nt";
	}
	else if (word == "offend") {
		spt_word = "ofEnd";
		ipa_word = "of<strong><u>e</u></strong>nd";
	}
	else if (word == "offends") {
		spt_word = "ofEndz";
		ipa_word = "of<strong><u>e</u></strong>ndz";
	}
	else if (word == "offens") {
		spt_word = "ofEnd";
		ipa_word = "of<strong><u>e</u></strong>ns";
	}
	else if (word == "ohio") {
		spt_word = "owhAyow";
		ipa_word = "oʊ̯h<strong><u>a</u></strong>ɪ̯oʊ̯";
	}
	else if (word == "ohios") {
		spt_word = "owhAyows";
		ipa_word = "oʊ̯h<strong><u>a</u></strong>ɪ̯oʊ̯s";
	}
	else if (word == "oiscrib") {
		spt_word = "oyskrIb";
		ipa_word = "oɪ̯skʀ<strong><u>i</u></strong>b";
	}
	else if (word == "oiscrips") {
		spt_word = "oyskrIps";
		ipa_word = "oɪ̯skʀ<strong><u>i</u></strong>ps";
	}
	else if (word == "oiscript") {
		spt_word = "oyskrIpt";
		ipa_word = "oɪ̯skʀ<strong><u>i</u></strong>pt";
	}
	else if (word == "oiscrisc") {
		spt_word = "oyskrIsk";
		ipa_word = "oɪ̯skʀ<strong><u>i</u></strong>sk";
	}
	else if (word == "oiscriscs") {
		spt_word = "oyskrIsks";
		ipa_word = "oɪ̯skʀ<strong><u>i</u></strong>sks";
	}
	else if (word == "oisdu") {
		spt_word = "oysdU";
		ipa_word = "oɪ̯sd<strong><u>u</u></strong>";
	}
	else if (word == "oisdus") {
		spt_word = "oysdUs";
		ipa_word = "oɪ̯sd<strong><u>u</u></strong>s";
	}
	else if (word == "oisghend") {
		spt_word = "oysgEnd";
		ipa_word = "oɪ̯sg<strong><u>e</u></strong>nd";
	}
	else if (word == "oisghends") {
		spt_word = "oysgEnds";
		ipa_word = "oɪ̯sg<strong><u>e</u></strong>nds";
	}
	else if (word == "oisghens") {
		spt_word = "oysgEns";
		ipa_word = "oɪ̯sg<strong><u>e</u></strong>ns";
	}
	else if (word == "oisklas") {
		spt_word = "oysklAs";
		ipa_word = "oɪ̯skl<strong><u>a</u></strong>s";
	}
	else if (word == "oiswind") {
		spt_word = "oyswInd";
		ipa_word = "oɪ̯sw<strong><u>i</u></strong>nd";
	}
	else if (word == "oiswinds") {
		spt_word = "oyswInds";
		ipa_word = "oɪ̯sw<strong><u>i</u></strong>nds";
	}
	else if (word == "oiswins") {
		spt_word = "oyswIns";
		ipa_word = "oɪ̯sw<strong><u>i</u></strong>ns";
	}
	else if (word == "oppos") {
		spt_word = "opOs";
		ipa_word = "op<strong><u>o</u></strong>s";
	}
	else if (word == "oregon") {
		spt_word = "Origën";
		ipa_word = "<strong><u>ɔ</u></strong>ʀiɡən";
	}
	else if (word == "oregons") {
		spt_word = "Origëns";
		ipa_word = "<strong><u>ɔ</u></strong>ʀiɡəns";
	}
	else if (word == "orpiment") {
		spt_word = "orpImënt";
		ipa_word = "oʁp<strong><u>i</u></strong>mənt";
	}
	else if (word == "orpiments") {
		spt_word = "orpImënts";
		ipa_word = "oʁp<strong><u>i</u></strong>mənts";
	}
	else if (word == "ostend") {
		spt_word = "ostEnd";
		ipa_word = "ost<strong><u>e</u></strong>nd";
	}
	else if (word == "ostends") {
		spt_word = "ostEnds";
		ipa_word = "ost<strong><u>e</u></strong>nds";
	}
	else if (word == "ostens") {
		spt_word = "ostEns";
		ipa_word = "ost<strong><u>e</u></strong>ns";
	}
	else if (word == "oxford") {
		spt_word = "Oksfërd";
		ipa_word = "<strong><u>o</u></strong>ːksfəʁd";
	}
	else if (word == "oxfords") {
		spt_word = "Oksfërdz";
		ipa_word = "<strong><u>o</u></strong>ːksfəʁdz";
	}
	else if (word == "p") {
		spt_word = "pe";
		ipa_word = "pe";
	}
	else if (word == "paris") {
		spt_word = "pAris <sup>(mythologia)</sup> / parIs <sup>(sei tod est id land)</sup>";
		ipa_word = "p<strong><u>a</u></strong>ʀis <sup>(mythologia)</sup> / pɐʀ<strong><u>i</u></strong>s <sup>(sei tod est id land)</sup>";
	}
	else if (word == "percent") {
		spt_word = "përtsEnt";
		ipa_word = "pəʁt͡s<strong><u>e</u></strong>nt";
	}
	else if (word == "percents") {
		spt_word = "përtsEnt";
		ipa_word = "pəʁt͡s<strong><u>e</u></strong>nts";
	}
	else if (word == "perfect") {
		spt_word = "përfEkt";
		ipa_word = "pəʁf<strong><u>e</u></strong>kt";
	}
	else if (word == "perfects") {
		spt_word = "përfEkts";
		ipa_word = "pəʁf<strong><u>e</u></strong>kts";
	}
	else if (word == "perhvdi") {
		spt_word = "pEr(h)vdi";
		ipa_word = "p<strong><u>e</u></strong>ʁ(h)vdi";
	}
	else if (word == "perigleg") {
		spt_word = "përiglEg";
		ipa_word = "pəʀɪgl<strong><u>e</u></strong>g";
	}
	else if (word == "periglecs") {
		spt_word = "përiglEks";
		ipa_word = "pəʀɪgl<strong><u>e</u></strong>ks";
	}
	else if (word == "periglect") {
		spt_word = "përiglEkt";
		ipa_word = "pəʀɪgl<strong><u>e</u></strong>kt";
	}
	else if (word == "peripuwen") {
		spt_word = "përipÜwën";
		ipa_word = "pəʀɪp<strong><u>y</u></strong>wən";
	}
	else if (word == "peripuwens") {
		spt_word = "përipÜwëns";
		ipa_word = "pəʀɪp<strong><u>y</u></strong>wəns";
	}
	else if (word == "peristyl") {
		spt_word = "përistÜl";
		ipa_word = "pəʀɪst<strong><u>y</u></strong>l";
	}
	else if (word == "peristyls") {
		spt_word = "përistÜls";
		ipa_word = "pəʀɪst<strong><u>y</u></strong>sl";
	}
	else if (word == "pehrnargument") {
		spt_word = "pe:rnargÜmënt";
		ipa_word = "peːʁnɐʁg<strong><u>y</u></strong>mənt";
	}
	else if (word == "pehrnarguments") {
		spt_word = "pe:rnargÜmënts";
		ipa_word = "peːʁnɐʁg<strong><u>y</u></strong>mənts";
	}
	else if (word == "perplex") {
		spt_word = "përplEks";
		ipa_word = "pəʁpl<strong><u>e</u></strong>ks";
	}
	else if (word == "persist") {
		spt_word = "përsIst";
		ipa_word = "pəʁs<strong><u>i</u></strong>st";
	}
	else if (word == "persists") {
		spt_word = "përsIsts";
		ipa_word = "pəʁs<strong><u>i</u></strong>sts";
	}
	else if (word == "persuas") {
		spt_word = "përswAs";
		ipa_word = "pəʁsw<strong><u>a</u></strong>s";
	}
	else if (word == "pervert") {
		spt_word = "përvErt";
		ipa_word = "pəʁv<strong><u>e</u></strong>ʁt";
	}
	else if (word == "pervers") {
		spt_word = "përvErs";
		ipa_word = "pəʁv<strong><u>e</u></strong>ʁs";
	}
	else if (word == "perverts") {
		spt_word = "përvErts";
		ipa_word = "pəʁv<strong><u>e</u></strong>ʁts";
	}
	else if (word == "pinocchio") {
		spt_word = "pinOkyo";
		ipa_word = "pin<strong><u>o</u></strong>kjo";
	}
	else if (word == "pipend") {
		spt_word = "pipEnd";
		ipa_word = "pɪp<strong><u>e</u></strong>nd";
	}
	else if (word == "pipends") {
		spt_word = "pipEndz";
		ipa_word = "pɪp<strong><u>e</u></strong>ndz";
	}
	else if (word == "pipens") {
		spt_word = "pipEns";
		ipa_word = "pɪp<strong><u>e</u></strong>ns";
	}
	else if (word == "precept") {
		spt_word = "prëtsEpt";
		ipa_word = "pʀət͡s<strong><u>e</u></strong>pt";
	}
	else if (word == "precepts") {
		spt_word = "prëtsEpts";
		ipa_word = "pʀət͡s<strong><u>e</u></strong>pts";
	}
	else if (word == "precid") {
		spt_word = "prëtsId";
		ipa_word = "pʀət͡s<strong><u>i</u></strong>d";
	}
	else if (word == "precids") {
		spt_word = "prëtsIdz";
		ipa_word = "pʀət͡s<strong><u>i</u></strong>dz";
	}
	else if (word == "precis") {
		spt_word = "prëtsIs";
		ipa_word = "pʀət͡s<strong><u>i</u></strong>s";
	}
	else if (word == "preemptive") {
		spt_word = "prëEmptiv";
		ipa_word = "pʀə<strong><u>e</u></strong>mptɪv";
	}
	else if (word == "prefect") {
		spt_word = "prëfEkt";
		ipa_word = "pʀəf<strong><u>e</u></strong>kt";
	}
	else if (word == "prefects") {
		spt_word = "prëfEkts";
		ipa_word = "pʀəf<strong><u>e</u></strong>kts";
	}
	else if (word == "prefer") {
		spt_word = "prëfEr";
		ipa_word = "pʀəf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "prefers") {
		spt_word = "prëfErs";
		ipa_word = "pʀəf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "prefert") {
		spt_word = "prëfErt";
		ipa_word = "pʀəf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "preghes") {
		spt_word = "prëgEs";
		ipa_word = "pʀəg<strong><u>e</u></strong>s";
	}
	else if (word == "present") {
		spt_word = "prëzEnt";
		ipa_word = "pʀəz<strong><u>e</u></strong>nt";
	}
	else if (word == "presents") {
		spt_word = "prëzEnts";
		ipa_word = "pʀəz<strong><u>e</u></strong>nts";
	}
	else if (word == "pretend") {
		spt_word = "prëtEnd";
		ipa_word = "pʀət<strong><u>e</u></strong>nd";
	}
	else if (word == "pretends") {
		spt_word = "prëtEndz";
		ipa_word = "pʀət<strong><u>e</u></strong>ndz";
	}
	else if (word == "pretens") {
		spt_word = "prëtEns";
		ipa_word = "pʀət<strong><u>e</u></strong>ns";
	}
	else if (word == "preterit") {
		spt_word = "preterIt";
		ipa_word = "pʀətəʀ<strong><u>i</u></strong>t";
	}
	else if (word == "preven") {
		spt_word = "prëvEn";
		ipa_word = "pʀəv<strong><u>e</u></strong>n";
	}
	else if (word == "prevens") {
		spt_word = "prëvEns";
		ipa_word = "pʀəv<strong><u>e</u></strong>ns";
	}
	else if (word == "prevent") {
		spt_word = "prëvEnt";
		ipa_word = "pʀəv<strong><u>e</u></strong>nt";
	}
	else if (word == "previd") {
		spt_word = "prëvId";
		ipa_word = "pʀəv<strong><u>i</u></strong>d";
	}
	else if (word == "previds") {
		spt_word = "prëvIds";
		ipa_word = "pʀəv<strong><u>i</u></strong>dz";
	}
	else if (word == "previdt") {
		spt_word = "prëvIdt";
		ipa_word = "pʀəv<strong><u>i</u></strong>dt";
	}
	else if (word == "previs") {
		spt_word = "prëvIs";
		ipa_word = "pʀəv<strong><u>i</u></strong>s";
	}
	else if (word == "prisindex") {
		spt_word = "prIzindëks";
		ipa_word = "pʀ<strong><u>i</u></strong>zindəks";
	}
	else if (word == "probeprist") {
		spt_word = "prObeprist";
		ipa_word = "pʀ<strong><u>o</u></strong>bepʀɪst";
	}
	else if (word == "probeprists") {
		spt_word = "prObeprists";
		ipa_word = "pʀ<strong><u>o</u></strong>bepʀɪsts";
	}
	else if (word == "procent") {
		spt_word = "protsEnt";
		ipa_word = "pʀot͡s<strong><u>e</u></strong>nt";
	}
	else if (word == "procents") {
		spt_word = "protsEnts";
		ipa_word = "pʀot͡s<strong><u>e</u></strong>nts";
	}
	else if (word == "projec") {
		spt_word = "projEk";
		ipa_word = "pʀoʒ<strong><u>e</u></strong>k";
	}
	else if (word == "projecs") {
		spt_word = "projEks";
		ipa_word = "pʀoʒ<strong><u>e</u></strong>ks";
	}
	else if (word == "project") {
		spt_word = "projEkt";
		ipa_word = "pʀoʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "projects") {
		spt_word = "projEkts";
		ipa_word = "pʀoʒ<strong><u>e</u></strong>kts";
	}
	else if (word == "prokrustes") {
		spt_word = "prokrUstës";
		ipa_word = "pʀokʀ<strong><u>u</u></strong>stəs";
	}
	else if (word == "prophet") {
		spt_word = "profEt";
		ipa_word = "pʀof<strong><u>e</u></strong>t";
	}
	else if (word == "prophets") {
		spt_word = "profEts";
		ipa_word = "pʀof<strong><u>e</u></strong>ts";
	}
	else if (word == "propos") {
		spt_word = "propOs";
		ipa_word = "pʀop<strong><u>o</u></strong>s";
	}
	else if (word == "prospec") {
		spt_word = "prospEk";
		ipa_word = "pʀosp<strong><u>e</u></strong>k";
	}
	else if (word == "prospecs") {
		spt_word = "prospEks";
		ipa_word = "pʀosp<strong><u>e</u></strong>ks";
	}
	else if (word == "prospect") {
		spt_word = "prospEkt";
		ipa_word = "pʀosp<strong><u>e</u></strong>kt";
	}
	else if (word == "prospects") {
		spt_word = "prospEkts";
		ipa_word = "pʀosp<strong><u>e</u></strong>kts";
	}
	else if (word == "protecs") {
		spt_word = "protEks";
		ipa_word = "pʀot<strong><u>e</u></strong>ks";
	}
	else if (word == "protect") {
		spt_word = "protEkt";
		ipa_word = "pʀot<strong><u>e</u></strong>kt";
	}
	else if (word == "proteg") {
		spt_word = "protEg";
		ipa_word = "pʀot<strong><u>e</u></strong>g";
	}
	else if (word == "protest") {
		spt_word = "protEst";
		ipa_word = "pʀot<strong><u>e</u></strong>st";
	}
	else if (word == "protests") {
		spt_word = "protEsts";
		ipa_word = "pʀot<strong><u>e</u></strong>sts";
	}
	else if (word == "proverb") {
		spt_word = "provErb";
		ipa_word = "pʀov<strong><u>e</u></strong>ʁb";
	}
	else if (word == "proverbs") {
		spt_word = "provErbs";
		ipa_word = "pʀov<strong><u>e</u></strong>ʁbs";
	}
	else if (word == "provid") {
		spt_word = "provId";
		ipa_word = "pʀov<strong><u>i</u></strong>d";
	}
	else if (word == "provids") {
		spt_word = "provIdz";
		ipa_word = "pʀov<strong><u>i</u></strong>dz";
	}
	else if (word == "providt") {
		spt_word = "provIdt";
		ipa_word = "pʀov<strong><u>i</u></strong>dt";
	}
	else if (word == "provis") {
		spt_word = "provIs";
		ipa_word = "pʀov<strong><u>i</u></strong>s";
	}
	else if (word == "puerto") {
		spt_word = "pwErto";
		ipa_word = "pw<strong><u>e</u></strong>ʁto";
	}
	else if (word == "puertos") {
		spt_word = "pwErtos";
		ipa_word = "pw<strong><u>e</u></strong>ʁtos";
	}
	else if (word == "pumpes") {
		spt_word = "pumps <sup>(id substantive)</sup> / pumpEs <sup>(id prev participe)</sup>";
		ipa_word = "pumps <sup>(id substantive)</sup> / pump<strong><u>e</u></strong>s <sup>(id prev participe)</sup>";
	}
	else if (word == "q") {
		spt_word = "ku";
		ipa_word = "ku";
	}
	else if (word == "r") {
		spt_word = "er";
		ipa_word = "eʁ";
	}
	else if (word == "recent") {
		spt_word = "rëtsEnt";
		ipa_word = "ʀət͡s<strong><u>e</u></strong>nt";
	}
	else if (word == "recep") {
		spt_word = "rëtsEp";
		ipa_word = "ʀət͡s<strong><u>e</u></strong>p";
	}
	else if (word == "receps") {
		spt_word = "rëtsEps";
		ipa_word = "ʀət͡s<strong><u>e</u></strong>ps";
	}
	else if (word == "recept") {
		spt_word = "rëtsEp";
		ipa_word = "ʀət͡s<strong><u>e</u></strong>pt";
	}
	else if (word == "recepts") {
		spt_word = "rëtsEpts";
		ipa_word = "ʀət͡s<strong><u>e</u></strong>pts";
	}
	else if (word == "recule") {
		spt_word = "rëkÜl";
		ipa_word = "ʀək<strong><u>y</u></strong>l";
	}
	else if (word == "recules") {
		spt_word = "rëkÜls";
		ipa_word = "ʀək<strong><u>y</u></strong>ls";
	}
	else if (word == "regret") {
		spt_word = "rëgrEt";
		ipa_word = "ʀəgʀ<strong><u>e</u></strong>t";
	}
	else if (word == "regrets") {
		spt_word = "rëgrEts";
		ipa_word = "ʀəgʀ<strong><u>e</u></strong>ts";
	}
	else if (word == "refer") {
		spt_word = "rëfEr";
		ipa_word = "ʀəf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "refers") {
		spt_word = "rëfErs";
		ipa_word = "ʀəf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "refert") {
		spt_word = "rëfErt";
		ipa_word = "ʀəf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "reflect") {
		spt_word = "rëflEkt";
		ipa_word = "ʀəfl<strong><u>e</u></strong>kt";
	}
	else if (word == "reflects") {
		spt_word = "rëflEkts";
		ipa_word = "ʀəfl<strong><u>e</u></strong>kts";
	}
	else if (word == "reflecs") {
		spt_word = "rëflEks";
		ipa_word = "ʀəfl<strong><u>e</u></strong>ks";
	}
	else if (word == "refleg") {
		spt_word = "rëflEg";
		ipa_word = "ʀəfl<strong><u>e</u></strong>g";
	}
	else if (word == "reflex") {
		spt_word = "rëflEks";
		ipa_word = "ʀəfl<strong><u>e</u></strong>ks";
	}
	else if (word == "rejec") {
		spt_word = "rejEk";
		ipa_word = "ʀəʒ<strong><u>e</u></strong>k";
	}
	else if (word == "rejecs") {
		spt_word = "rëjEks";
		ipa_word = "ʀəʒ<strong><u>e</u></strong>ks";
	}
	else if (word == "reject") {
		spt_word = "rëjEktt";
		ipa_word = "ʀəʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "remix") {
		spt_word = "rëmIks";
		ipa_word = "ʀəm<strong><u>i</u></strong>ks";
	}
	else if (word == "remixs") {
		spt_word = "rëmIks";
		ipa_word = "ʀəm<strong><u>i</u></strong>ks";
	}
	else if (word == "remixt") {
		spt_word = "rëmIkst";
		ipa_word = "ʀəm<strong><u>i</u></strong>kst";
	}
	else if (word == "reper") {
		spt_word = "rëpEr";
		ipa_word = "ʀəp<strong><u>e</u></strong>ʁ";
	}
	else if (word == "repers") {
		spt_word = "rëpErs";
		ipa_word = "ʀəp<strong><u>e</u></strong>ʁs";
	}
	else if (word == "repert") {
		spt_word = "rëpErt";
		ipa_word = "ʀəp<strong><u>e</u></strong>ʁt";
	}
	else if (word == "resid") {
		spt_word = "rëzId";
		ipa_word = "ʀəz<strong><u>i</u></strong>d";
	}
	else if (word == "resids") {
		spt_word = "rëzIds";
		ipa_word = "ʀəz<strong><u>i</u></strong>dz";
	}
	else if (word == "residt") {
		spt_word = "rëzIdt";
		ipa_word = "ʀəz<strong><u>i</u></strong>dt";
	}
	else if (word == "resis") {
		spt_word = "rëzIs";
		ipa_word = "ʀəz<strong><u>i</u></strong>s";
	}
	else if (word == "respect") {
		spt_word = "rëspEkt";
		ipa_word = "ʀəsp<strong><u>e</u></strong>kt";
	}
	else if (word == "respects") {
		spt_word = "rëspEkts";
		ipa_word = "ʀəsp<strong><u>e</u></strong>kts";
	}
	else if (word == "respex") {
		spt_word = "rëspEks";
		ipa_word = "ʀəsp<strong><u>e</u></strong>ks";
	}
	else if (word == "ressentiment") {
		spt_word = "resëntImënt";
		ipa_word = "ʀesənt<strong><u>i</u></strong>mənt";
	}
	else if (word == "ressentiments") {
		spt_word = "resëntImënts";
		ipa_word = "ʀesənt<strong><u>i</u></strong>mənts";
	}
	else if (word == "restrict") {
		spt_word = "rëstrIkt";
		ipa_word = "ʀəstʀ<strong><u>i</u></strong>kt";
	}
	else if (word == "restricts") {
		spt_word = "rëstrIkts";
		ipa_word = "ʀəstʀ<strong><u>i</u></strong>kts";
	}
	else if (word == "resurrecs") {
		spt_word = "rëzurrEks";
		ipa_word = "ʀəzur<strong><u>e</u></strong>ks";
	}
	else if (word == "resurrect") {
		spt_word = "rëzurrEkt";
		ipa_word = "ʀəzur<strong><u>e</u></strong>kt";
	}
	else if (word == "resurreg") {
		spt_word = "rëzurrEg";
		ipa_word = "ʀəzur<strong><u>e</u></strong>g";
	}
	else if (word == "revers") {
		spt_word = "rëvErs";
		ipa_word = "ʀəv<strong><u>e</u></strong>ʁs";
	}
	else if (word == "rna") {
		spt_word = "er en a";
		ipa_word = "eʁ en a";
	}
	else if (word == "s") {
		spt_word = "es";
		ipa_word = "es";
	}
	else if (word == "sars") {
		spt_word = "es a er es";
		ipa_word = "es a eʁ es";
	}
	else if (word == "secret") {
		spt_word = "sëkrEt";
		ipa_word = "səkʀ<strong><u>e</u></strong>t";
	}
	else if (word == "secrets") {
		spt_word = "sëkrEts";
		ipa_word = "səkʀ<strong><u>e</u></strong>ts";
	}
	else if (word == "selecs") {
		spt_word = "sëlEks";
		ipa_word = "səl<strong><u>e</u></strong>ks";
	}
	else if (word == "select") {
		spt_word = "sëlEkt";
		ipa_word = "səl<strong><u>e</u></strong>kt";
	}
	else if (word == "seleg") {
		spt_word = "sëlEg";
		ipa_word = "səl<strong><u>e</u></strong>g";
	}
	else if (word == "seloswent") {
		spt_word = "sEloswënt";
		ipa_word = "s<strong><u>e</u></strong>loswənt";
	}
	else if (word == "seloswents") {
		spt_word = "sEloswënts";
		ipa_word = "s<strong><u>e</u></strong>loswənts";
	}
	else if (word == "semject") {
		spt_word = "sëmjEkt";
		ipa_word = "səmʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "semjects") {
		spt_word = "sëmjEkts";
		ipa_word = "səmʒ<strong><u>e</u></strong>kts";
	}
	else if (word == "suaodent") {
		spt_word = "swaOdënt";
		ipa_word = "swɐ<strong><u>o</u></strong>dənt";
	}
	else if (word == "suapit") {
		spt_word = "swapIt";
		ipa_word = "swɐp<strong><u>i</u></strong>t";
	}
	else if (word == "subject") {
		spt_word = "subjEkt";
		ipa_word = "subʒ<strong><u>e</u></strong>kt";
	}
	else if (word == "subjects") {
		spt_word = "subjEkts";
		ipa_word = "subʒ<strong><u>e</u></strong>kts";
	}
	else if (word == "submerg") {
		spt_word = "submErg";
		ipa_word = "subm<strong><u>e</u></strong>ʁg";
	}
	else if (word == "submercs") {
		spt_word = "submErks";
		ipa_word = "subm<strong><u>e</u></strong>ʁs";
	}
	else if (word == "submerct") {
		spt_word = "submErkt";
		ipa_word = "subm<strong><u>e</u></strong>ʁt";
	}
	else if (word == "submers") {
		spt_word = "submErs";
		ipa_word = "subm<strong><u>e</u></strong>ʁs";
	}
	else if (word == "subven") {
		spt_word = "subvEn";
		ipa_word = "subv<strong><u>e</u></strong>n";
	}
	else if (word == "subvens") {
		spt_word = "subvEns";
		ipa_word = "subv<strong><u>e</u></strong>ns";
	}
	else if (word == "subvent") {
		spt_word = "subvEnt";
		ipa_word = "subv<strong><u>e</u></strong>nt";
	}
	else if (word == "suspend") {
		spt_word = "suspEnd";
		ipa_word = "susp<strong><u>e</u></strong>nd";
	}
	else if (word == "suspends") {
		spt_word = "suspEndz";
		ipa_word = "susp<strong><u>e</u></strong>ndz";
	}
	else if (word == "suspens") {
		spt_word = "suspEns";
		ipa_word = "susp<strong><u>e</u></strong>ns";
	}
	else if (word == "suggest") {
		spt_word = "sugdjEst";
		ipa_word = "sugd͡ʒ<strong><u>e</u></strong>st";
	}
	else if (word == "suggests") {
		spt_word = "sugdjEsts";
		ipa_word = "sugd͡ʒ<strong><u>e</u></strong>sts";
	}
	else if (word == "supervid") {
		spt_word = "süpërvId";
		ipa_word = "sypəʁv<strong><u>i</u></strong>d";
	}
	else if (word == "supervids") {
		spt_word = "süpërvIds";
		ipa_word = "sypəʁv<strong><u>i</u></strong>ds";
	}
	else if (word == "supervidt") {
		spt_word = "süpërvIdt";
		ipa_word = "sypəʁv<strong><u>i</u></strong>dt";
	}
	else if (word == "supervis") {
		spt_word = "süpërvIs";
		ipa_word = "sypəʁv<strong><u>i</u></strong>s";
	}
	else if (word == "supoglecs") {
		spt_word = "supoglEks";
		ipa_word = "supogl<strong><u>e</u></strong>ks";
	}
	else if (word == "supoglect") {
		spt_word = "supoglEkt";
		ipa_word = "supogl<strong><u>e</u></strong>kt";
	}
	else if (word == "supogleg") {
		spt_word = "supoglEg";
		ipa_word = "supogl<strong><u>e</u></strong>g";
	}
	else if (word == "supprems") {
		spt_word = "suprEms";
		ipa_word = "supʀ<strong><u>e</u></strong>ms";
	}
	else if (word == "suppremt") {
		spt_word = "suprEmt";
		ipa_word = "supʀ<strong><u>e</u></strong>mt";
	}
	else if (word == "supprement") {
		spt_word = "suprEmënt";
		ipa_word = "supʀ<strong><u>e</u></strong>mənt";
	}
	else if (word == "surpris") {
		spt_word = "surprIs";
		ipa_word = "suʁpʀ<strong><u>i</u></strong>s";
	}
	else if (word == "surrecs") {
		spt_word = "surrEks";
		ipa_word = "sur<strong><u>e</u></strong>ks";
	}
	else if (word == "surrect") {
		spt_word = "surrEkt";
		ipa_word = "sur<strong><u>e</u></strong>kt";
	}
	else if (word == "surreg") {
		spt_word = "surrEg";
		ipa_word = "sur<strong><u>e</u></strong>g";
	}
	else if (word == "suspec") {
		spt_word = "suspEk";
		ipa_word = "susp<strong><u>e</u></strong>k";
	}
	else if (word == "suspecs") {
		spt_word = "suspEks";
		ipa_word = "susp<strong><u>e</u></strong>ks";
	}
	else if (word == "suspect") {
		spt_word = "suspEkt";
		ipa_word = "susp<strong><u>e</u></strong>kt";
	}
	else if (word == "sydney") {
		spt_word = "sIdni";
		ipa_word = "s<strong><u>i</u></strong>dni";
	}
	else if (word == "sydneys") {
		spt_word = "sIdnis";
		ipa_word = "s<strong><u>i</u></strong>dnis";
	}
	else if (word == "t") {
		spt_word = "te";
		ipa_word = "te";
	}
	else if (word == "tennessee") {
		spt_word = "tänësI";
		ipa_word = "tɛnəs<strong><u>i</u></strong>";
	}
	else if (word == "tennessees") {
		spt_word = "tänësIs";
		ipa_word = "tɛnəs<strong><u>i</u></strong>s";
	}
	else if (word == "transfer") {
		spt_word = "transfEr";
		ipa_word = "tʀansf<strong><u>e</u></strong>ʁ";
	}
	else if (word == "transfers") {
		spt_word = "transfErs";
		ipa_word = "tʀansf<strong><u>e</u></strong>ʁs";
	}
	else if (word == "transfert") {
		spt_word = "transfErt";
		ipa_word = "tʀansf<strong><u>e</u></strong>ʁt";
	}
	else if (word == "transcrib") {
		spt_word = "transkrIb";
		ipa_word = "tʀɐnskʀ<strong><u>i</u></strong>b";
	}
	else if (word == "transcrips") {
		spt_word = "transkrIps";
		ipa_word = "tʀɐnskʀ<strong><u>i</u></strong>ps";
	}
	else if (word == "transcript") {
		spt_word = "transkrIpt";
		ipa_word = "tʀɐnskʀ<strong><u>i</u></strong>pt";
	}
	else if (word == "tv") {
		spt_word = "te ve";
		ipa_word = "te ve";
	}
	else if (word == "ubklas") {
		spt_word = "ubklAs";
		ipa_word = "ubkl<strong><u>a</u></strong>s";
	}
	else if (word == "uperklas") {
		spt_word = "üpërklAs";
		ipa_word = "ypəʁkl<strong><u>a</u></strong>s";
	}
	else if (word == "v") {
		spt_word = "ve";
		ipa_word = "ve";
	}
	else if (word == "vhs") {
		spt_word = "ve hatc es";
		ipa_word = "ve hat͡ʃ es";
	}
	else if (word == "w") {
		spt_word = "we";
		ipa_word = "we";
	}
	else if (word == "washington") {
		spt_word = "wOcingtën";
		ipa_word = "w<strong><u>ɔ</u></strong>ʃɪŋtən";
	}
	else if (word == "washingtons") {
		spt_word = "wOcingtëns";
		ipa_word = "w<strong><u>ɔ</u></strong>ʃɪŋtəns";
	}
	else if (word == "wc") {
		spt_word = "we tse";
		ipa_word = "we t͡se";
	}
	else if (word == "wisconsin") {
		spt_word = "wëskAnsën";
		ipa_word = "wəsk<strong><u>a</u></strong>nsən";
	}
	else if (word == "wisconsins") {
		spt_word = "wëskAnsëns";
		ipa_word = "wəsk<strong><u>a</u></strong>nsəns";
	}
	else if (word == "wyoming") {
		spt_word = "wayOwming";
		ipa_word = "waɪ̯<strong><u>o</u></strong>ʊ̯mɪŋ";
	}
	else if (word == "wyomings") {
		spt_word = "wayOwmings";
		ipa_word = "waɪ̯<strong><u>o</u></strong>ʊ̯mɪŋs";
	}
	else if (word == "x") {
		spt_word = "iks";
		ipa_word = "iks";
	}
	else if (word == "y") {
		spt_word = "ü";
		ipa_word = "y";
	}
	else if (word == "yeleck") {
		spt_word = "yëlEk";
		ipa_word = "jəl<strong><u>e</u></strong>k";
	}
	else if (word == "yelecks") {
		spt_word = "yëlEks";
		ipa_word = "jəl<strong><u>e</u></strong>ks";
	}
	else if (word == "yoinkjiae") {
		spt_word = "yoynkjiAy";
		ipa_word = "joɪ̯ŋkʒi<strong><u>a</u></strong>ɪ̯";
	}
	else if (word == "yoinkjiaes") {
		spt_word = "yoynkjiAys";
		ipa_word = "joɪ̯ŋkʒi<strong><u>a</u></strong>ɪ̯s";
	}
	else if (word == "yui") {
		spt_word = "yuI";
		ipa_word = "ju<strong><u>i</u></strong>";
	}
	else if (word == "z") {
		spt_word = "dzed";
		ipa_word = "dzed";
	}

	return { spt: spt_word, ipa: ipa_word };
}

export function transcribe(entry) {
	// The original engine accepts only the letters a-z.
	const words = entry.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().match(/[a-z]+/g) || [];
	const parts = words.map(pronunciator);
	return {
		spt: parts.map(part => part.spt).join(" "),
		ipa: parts.map(part => part.ipa).join(" ")
	};
}
