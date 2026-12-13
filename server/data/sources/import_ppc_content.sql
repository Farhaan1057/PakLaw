-- PakLaw PPC content import
-- Generated from the extracted Pakistan Code PDF.
-- Only current metadata-only versions are eligible.
BEGIN;

DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '161. Public servant taking gratification other than legal remuneration in respect of an official act. 
Whoever, being or expecting to be a public servant, accepts or obtains, or agrees to accept, or attempts to 
obtain from any person, for himself or for any other person, any gratification whatever, other than legal 
remuneration, as a motive or reward for doing or for bearing to do any official act or for showing or for bearing 
to show, in the exercise of his official functions, favour or disfavour to any person, or for rendering or 
attempting to render any service or disservice to any person, 2[with the 3[Federal], or any Provincial 
Government or Legislature], or with any public servant, as such, shall be punished with imprisonment of either 
description for a term which may extend to three years or with fine or with both. 
 
 
1Subs. by Ord. No. 86 of 2002, s. 2 and Sch. I, for “one hundred rupees”. 
2Subs. by A. O., 1937, for “with the Legislative or Executive G. of I., or with the Government of any Presidency, or with any Lieutenant-Governor”. 
3Subs. by the Federal Adaptation of Laws Order, 1975 (P.O. No. 4 of 1975), Art. 2 and Table for “Central”. 

Explanation. 
“Expecting to be a public servant.” If a person not expecting to be in office 
obtains a gratification by deceiving others into a belief that he is about to be in office, and that he will 
then serve them, he may be guilty of cheating, but he is not guilty of the offence defined in this 
section. 
 
“Gratification.” The word “gratification” is not restricted to pecuniary gratifications, or to 
gratifications estimable in money. 
 
“Legal remuneration.” The words “legal remuneration” are not restricted to remuneration which  
a public servant can lawfully demand, but include all remuneration which he is permitted by the 
l[authority by which he is employed], to accept. 
“A motive or reward for doing.” A person who receives a gratification as a motive for doing what 
he does not intend to do, or as a reward for doing what he has not done, comes within these words. 
 
2[‘Public servant’. In this section and in sections 162, 163, 164, 165, 166, 167, 168, 169 and 409, 
‘public servant’ includes an employee of any corporation or other body or organization set up, 
controlled or administered by, or under the authority of, the Federal Government.] 
 
Illustrations 
 
(a) A, a munsif, obtains from Z, a banker, a situation in Z''s bank for A’s brother, as a reward 
to A for deciding a cause in favour of Z. A has committed the offence defined in this 
section. 
 
(b) A, holding the office of 3[Consul] at the Court of a 4[Foreign] Power accepts a lakh of 
rupees from the Minister of that Power. It does not appear, that A accepted this sum as a 
motive or reward for doing or forbearing to do any particular official act, or for rendering 
or attempting to render any particular service to that Power with the 5[Government of 
Pakistan]. But it does appear that A accepted the sum as a motive or reward for generally 
showing favour in the exercise of his official functions to that Power. A has committed 
the offence defined in this section. 
 
(c) A, a public servant, induces Z erroneously to believe that A’s influence with the 
Government has obtained a title for Z and thus induces Z to give A money as a reward for 
this service. A has committed the offence defined in this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 98
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 161, version ID 98, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '162. Taking gratification, in order, by corrupt or illegal means to influence public servant. 
Whoever accepts or obtains, or agrees to accept, or attempts to obtain, from any person, for himself 
or for any other person, any gratification whatever as a motive or reward for inducing, by corrupt or 
illegal means, any public servant to do or to forbear to do any official act, or in the exercise of the 
official functions of such public servant to show favour or disfavour to any person, or to render or 
attempt to render any service or disservice to any person 6[with the 7[Federal] or any Provincial  
 
lSubs. by the Criminal Law Amdt. Act, 1953 (37 of 1953), s. 2, for “government, which he serves”. 
2Added by the Prevention of Corruption Laws (Amdt.) Act, 1977 (13 of 1977). s. 2 and Sch. 
3Subs. by A. O.,1961 Art. 2 and Sch., for “Resident” (w.e.f. 23rd March, 1956). 
4Subs. ibid., for “subsidiary” (w.e.f. 23rd March, 1956). 
5Subs. ibid., for “British Government” (w.e.f. 23rd March, 1956). 
6Subs. by A. O., 1937, for “with the Legislative or Executive G. of  I., or with the Govt. of any Presidency, or with any Lieutenant-Governor”. 
7 Subs. by the Federal Adaptation of Laws Order, 1975 (P.O. No. 4 of 1975), Art. 2 and Table for “Central”. 

Government  or Legislature], or with any public servant, as such, shall be punished with imprisonment 
of either description for a term which may extend to three years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 27
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 162, version ID 27, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '163. Taking gratification, for exercise of personal influence with public servant. Whoever 
accepts or obtains, or agrees to accept or attempts to obtain, from any person, for himself or for any 
other person, any gratification whatever, as a motive or reward for inducing, by the exercise of 
personal influence, any public servant to do or to forbear to do any official act, or in the exercise of 
the official functions of such public servant to show favour or disfavour to any person, or to render or 
attempt to render any service or disservice to any person l[with the 2[Federal] or any Provincial 
Government or Legislature], or with any public servant, as such, shall be punished with simple 
imprisonment for a term which may extend to one year, or with fine, or with both. 
 
Illustration 
 
An advocate who receives a fee for arguing a case before a Judge ; a person who receives pay for 
arranging and correcting a memorial addressed to Government, setting forth the services and claims 
of the memorialist ; a paid agent for a condemned criminal, who lays before the Government 
statements tending to show that the condemnation was unjust, 
as they do not exercise or profess to exercise personal influence. 
are not within this section, inasmuch',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 109
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 163, version ID 109, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '164. Punishment for abetment by public servant of offences defined in section 162 or 163. 
Whoever, being a public servant, in respect of whom either of the offences defined in the last two 
preceding sections is committed, abets the offence, shall be punished with imprisonment of either 
description for a term which may extend to three years, or with fine, or with both. 
 
Illustration 
 
A is a public servant. B, A’s wife, receives a present as a motive for soliciting A to give an office 
to a particular person. A abets her doing so. B is punishable with imprisonment for a term not 
exceeding one year, or with fine, or with both. A is punishable with imprisonment for a term which 
may extend to three years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 92
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 164, version ID 92, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '165. Public servant obtaining valuable thing, without consideration from person concerned 
in proceeding or business transacted by such public servant. Whoever, being a public servant, 
accepts or obtains, or agrees to accept or attempts to obtain, for himself, or for any other person, any 
valuable thing without consideration, or for a consideration which he knows to be inadequate, 
 
from any person whom he knows to have been, or to be, or to be likely to be concerned in any 
proceeding or business transacted or about to be transacted by such public servant, or having any 
connection with the official functions of himself or of any public servant to whom he is subordinate, 
or from any person whom he knows to be interested in or related to the person so concerned, 
shall be, punished with 3[imprisonment of either description for a term which may extend to three 
years], or with fine, or with both. 
 
lSubs. by A. O., 1937 for “with the Legislative or Executive G. of  I., or with the Govt. of any Presidency, or with any Lieutenant-Governor”. 
2 Subs. by the Federal Adaptation of Laws Order, 1975 (P.O. No. 4 of 1975), Art. 2 and Table for “Central”. 
3Subs. by the Criminal Law Amdt. Act, 1953 (37 of 1953), s. 2, for “simple imprisonment for a term which may extend to two years.” 

Illustrations 
 
(a) A, a Collector, hires a house of Z, who has a settlement case pending before him.  It  is agreed that 
A shall pay fifty rupees a month, the house being such that, if the bargain were made in good faith, 
A would be required to pay two hundred rupees a month. A has obtained a valuable thing from Z 
without adequate consideration. 
 
(b) A, a Judge, buys of Z, who has a case pending in A’s Court, Government promissory notes at a 
discount, when they are selling in the market at a premium. A has obtained a valuable thing from Z 
without adequate consideration. 
 
(c) Z’s brother is apprehended and taken before A, a Magistrate, on a charge of perjury. A sells to Z 
shares in a bank at a premium, when they are selling in the market at a discount. Z pays A for the 
shares accordingly. The money so obtained by A is a valuable thing obtained by him without ade- 
quate consideration.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 40
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 165, version ID 40, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '1[165A. Punishment for abetment of offences defined in sections 161 and 165. Whoever abets any 
offence punishable under section 161 or section 165 shall, whether the offence abetted is or is not committed in 
consequence of the abetment, be punished with the punishment provided for the offence.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 84
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 165A, version ID 84, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '2[165B. Certain abettors excepted. A person shall be deemed not to abet an offence punishable under 
section 161 or section 165 if he is induced, compelled, coerced, or intimidated to offer or give any such 
gratification as is referred to in section 161 for any of the purposes mentioned therein, or any valuable thing 
without consideration, or for an inadequate consideration, to any such public servant as is referred to in section 
165.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 117
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 165B, version ID 117, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '166. Public servant disobeying law, with intent to cause injury to any person. 
[(1)]3 Whoever, being 
a public servant, knowingly disobeys any direction of the law as to the way in which he  is to conduct himself  
as such public servant, intending to cause, or knowing it to be likely that he will, by such disobedience, cause 
injury to any person, shall be punished with simple imprisonment for a term which may extend to one year, or 
with fine, or with both. 
 
3[(2) Whoever being a public servant entrusted with the investigation of a case fails to carry out the 
investigation properly or diligently or fails to pursue the case in any court of law properly and in breach of his 
duties shall be punished with imprisonment of either description for a term which may extend to three years 
or with fine or with both.] 
 
Illustration 
 
A, being an officer directed by law to take property in execution, in order to satisfy a decree pronounced in 
Z’s favour by a Court of Justice, knowingly disobeys that direction of law, with the knowledge that he is likely 
thereby to cause injury to Z. A has committed the offence defined in this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 58
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 166, version ID 58, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '167. Public servant framing an incorrect document with intent to cause injury. Whoever, being a 
public servant, and being, as such public servant, charged with the preparation or translation of any document, 
frames or translates that document in a manner which he knows or believes to be incorrect, intending thereby to 
cause or knowing it to be likely that he may thereby cause injury to any person, shall be punished with 
imprisonment of either description for a term which may extend to three years, or with fine, or with both. 
 
 
1S.165A was ins. by the Criminal Law Amdt. Act, 1953 (37 of 1953), s. 2. 
2S.165B was ins. by the Pakistan Penal Code (Amdt.) Ordinance, 1962 (59 of 1962), s. 2. 
3Renumber and added by Act XLIV of 2016, s. 3.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 115
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 167, version ID 115, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '168. Public servant unlawfully engaging in trade. Whoever, being a public servant, and being 
legally bound as such public servant not to engage in trade, engages in trade, shall be punished with 
simple imprisonment for a term which may extend to one year, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 20
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 168, version ID 20, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '169. Public servant unlawfully buying or bidding for property. Whoever, being a public 
servant, and being legally bound as such public servant, not to purchase or bid for certain property, 
purchases or bids for that property, either in his own name or in the name of another, or jointly, or in 
shares with others, shall be punished with simple imprisonment for a term which may extend to two 
years, or with fine, or with both ; and the property, if purchased, shall be confiscated.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 9
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 169, version ID 9, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '170. Personating a public servant. Whoever pretends to hold any particular office as a public 
servant, knowing that he does not hold such office or falsely personates any other person holding 
such office, and in such assumed character does or attempts to do any act under colour of such office, 
shall be punished with imprisonment of either description, for a term which may extend to two years, 
or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 19
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 170, version ID 19, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171. Wearing garb or carrying token used by public servant with fraudulent intent. 
Whoever, not belonging to a certain class of public servants, wears any garb or carries any token 
resembling any garb or token used by that class of public servants, with the intention that it may be 
believed, or with the knowledge that it is likely to be believed, that he belongs to that class of public 
servants, shall be punished with imprisonment of either description, for a term which may extend to 
three months, or with fine which may extend to 2[six hundred rupees], or with both. 
 
 
 
1[CHAPTER IXA 
OF OFFENCES RELATING TO ELECTIONS',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 37
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171, version ID 37, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171A. “Candidates” “Electoral right” defined. For the purposes of this Chapter 
 
(a) “candidate” means a person who has been nominated as a candidate at any election and 
includes a person who, when an election is in contemplation, holds himself out as a 
prospective candidate thereat ; provided that he is subsequently nominated as a candidate 
at such election ; 
 
(b) “electoral right” means the right of a person to stand, or not to stand as, or to withdraw 
from being, a candidate or to vote or refrain from voting at an election.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 112
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171A, version ID 112, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171B. Bribery. (1) Whoever 
 
(i) gives a gratification to any person with the object of inducing him or any other person to 
exercise any electoral right or of rewarding any person for having exercised any such 
right ; or 
 
(ii) accepts either for himself or for any other person any gratification as a reward for 
exercising any such right or for inducing or attempting to induce any other person, to 
exercise any such right, 
 
1Chapter IXA ins. by the Elections Offences and Inquiries Act, 1920 (39 of 1920), s. 2. 
2Subs.by Ord.86 of 2002, s.2 and Sch.I 

commits the offence of bribery : 
 
Provided that a declaration of public policy or a promise of public action shall not be an offence 
under this section. 
 
(2) A person who offers, or agrees to give, or offers or attempts to procure, a gratification shall be 
deemed to give a gratification. 
 
(3) A person who obtains or agrees to accept or attempts to obtain a gratification shall be deemed 
to accept a gratification, and a person who accepts a gratification as a motive for doing what he does 
not intend to do, or as a reward for doing what he has not done, Shall be deemed to have accepted the 
gratification as a reward.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 32
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171B, version ID 32, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171C. Undue influence at elections. 
(1) Whoever voluntarily interferes or attempts to interfere 
with the free exercise of any electoral right commits the offence of undue influence at an election. 
 
(2) Without prejudice to the generality of the provisions of sub-section (1), whoever 
 
(a) threatens any candidate or voter, or any person in whom a candidate or voter is interested, 
with injury of any kind, or 
 
(b) induces or attempts to induce a candidate or voter to believe that he or any person in 
whom he is interested will become or will be rendered an object of Divine displeasure or 
of spiritual censure, 
 
shall be deemed to interfere with the free exercise of the electoral right of such candidate or  
voter, within the meaning of sub-section (1). 
 
(3) A declaration of public policy or a promise of public action, or the mere exercise of a legal 
right without intent to interfere with an electoral right, shall not be deemed to be interference within 
the meaning of this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 87
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171C, version ID 87, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171D. Personation at elections. Whoever at an election applies for a voting paper or votes in the 
name of any other person, whether living or dead, or in a fictitious name, or who having voted once at 
such election applies at the same election for a voting paper in his own name, and whoever abets, 
procures or attempts to procure the voting by any person in any such way, commits the offence of 
personation at an election.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 11
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171D, version ID 11, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171E. Punishment for bribery. Whoever commits the offence of bribery shall be punished with 
imprisonment of either description for a term which may extend to one year, or with fine, or with 
both: 
 
Provided that bribery by treating shall be punished with fine only. 
 
Explanation. ‘Treating’ means that form of bribery where the gratification consists in food, 
drink, entertainment, or provision.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 21
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171E, version ID 21, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171F. Punishment for undue influence or personation at an election. Whoever commits the 
offence of undue influence or personation at an election shall be punished with imprisonment of 
either description for a term which may extend to one year, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 45
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171F, version ID 45, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171G. False statement in connection with an election. Whoever with intent to affect the result 
of an election makes or publishes any statement purporting to be a statement of fact which is false 
and which he either knows or believes to be false or does not believe to be true, in relation to the 
personal character or conduct of any candidate shall be punished with fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 3
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171G, version ID 3, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171H. Illegal payments in connection with an election. Whoever without the general or special 
authority in writing of a candidate incurs or authorizes expenses on account of the holding of any 
public meeting, or upon any advertisement, circular or publication, or in any other way whatsoever 
for the purpose of promoting or procuring the election of such candidate, shall be punished with fine 
which may extend 1[one thousand five hundred rupees]: 
Provided that if any person having incurred any such expenses not exceeding the amount of ten 
rupees without authority obtains within ten days from the date on which such expenses were incurred 
the approval in writing of the candidate he shall be deemed to have incurred such expenses with the 
authority of the candidate.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 39
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171H, version ID 39, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '171I. Failure to keep election accounts. Whoever being required by any law for the time being 
in force or any rule having the force of law to keep accounts of expenses incurred at or in connection 
with an election fails to keep such accounts shall be punished with fine which may extend to five 
hundred rupees.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 102
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171I, version ID 102, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '2[171J. Inducing any person not to participate in any election or referendum, etc.__ Whoever 
by words, either spoken or written, or by visible representation, induces or, directly or indirectly, 
persuades or instigates, any person not to participate in, or to boycott, any election or referendum, or not 
to exercise his right of vote thereat, shall be punishable with imprisonment of either description for a 
term which may extend to three years, or with fine which may extend to five lac rupees, or with both.] 
 
 
 
CHAPTER X 
 
OF CONTEMPTS OF THE LAWFUL AUTHORITY OF PUBLIC SERVANTS.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 95
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 171J, version ID 95, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '172. Absconding to avoid service of summons or other proceeding. Whoever absconds in 
order to avoid being served with a summons, notice or order proceeding from any public servant 
legally competent, as such public servant, to issue such summons, notice or order, shall be punished 
with simple imprisonment for a term which may extend to one month, or with fine which may extend 
to 1[one thousand five hundred rupees], or with both ; 
or, if the summons or notice or order is to attend in person or by agent, or to produce a document 
in a Court of Justice, with simple imprisonment for a term which may extend to six months, or with 
fine which may extend to 1[three thousand rupees], or with both. 
 
1Sub.by ord No.86 of 2002,s.2 & sch.I, “five hundred rupees”. 
2Added by ord.LIV of 1984,s.2',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 54
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 172, version ID 54, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '173. Preventing service of summons or other proceeding, or preventing publication thereof. 
Whoever in any manner intentionally prevents the serving on himself, or on any other person, of any 
summons, notice or order proceeding from any public servant legal1y competent as such public 
servant, to issue such summons, notice or order, 
 
or intentionally prevents the lawful affixing to any place of any such summons, notice or order, 
 
or intentionally removes any such summons, notice or order, from any place to which it is 
lawfully affixed, 
 
or intentionally prevents the lawful making of any proclamation, under the authority of any public 
servant legally competent, as such public servant, to direct such proclamation to be made, 
 
shall be punished with simple imprisonment for a term which may extend to one month, or with 
fine which may extend to 5[one thousand five hundred rupees], or with both ; 
or, if the summons, notice, order or proclamation is to attend in person or by agent, or to produce 
a document in a Court of Justice, with simple imprisonment for a term which may extend to six 
months, or with fine which may extend to 5[three thousand rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 5
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 173, version ID 5, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '174. Non-attendance in obedience to an order from public servant. Whoever, being legally 
bound to attend in person or by an agent at a certain place and time in obedience to a summons, 
notice, order or proclamation proceeding from any public servant legally competent, as such public 
servant, to issue the same, 
 
intentionally omits to attend at that place or time, or departs from the place where he is bound to 
attend before the time at which it is lawful for him to depart, 
 
shall be punished with simple imprisonment for a term which may extend to one month, or with 
fine which may extend to 5[one thousand five hundred rupees], or with both; 
or, if the summons, notice, order or proclamation is to attend in person or by agent in a Court of 
Justice, with simple imprisonment for a term which may extend to six months, or with fine which may 
extend to 5[three thousand rupees], or with both 1[;] 
2[or, if the proclamation be under section 87 of the Code of Criminal Procedure, 1898, with 
imprisonment which may extend to three years, or with fine, or with both.] 
 
Illustrations 
 
(a) A, being legally bound to appear before the 3[High Court of 4[Sind]] in obedience to a 
subpoena issuing from that Court, intentionally omits to appear. A has committed the 
offence defined in this section. 
 
1Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2, and Sch., for full stop. 
2New para added ibid. 
3Subs. by the Federal Laws (Revision and Declaration) Act, 1951 (26 of 1951), s. 4 and III Sch., for “Supreme Court at Calcutta”. 
4Subs. by the Federal Laws (Revision and Declaration) Ordinance, 1981 (27 of 1981), s. 3 and II Sch., for “East Pakistan” which was previously subs. by A. O., 1961, Art. 2, for “East 
Bengal” (w.e.f. 23rd March, 1956). 
5 Subs. by Ord. 86 of 02, s. 2 & Sch. I. 

(b) A, being legally bound to appear before a Zila Judge, as a witness, in obedience to a 
summons issued by that Zila Judge, intentionally omits to appear. A has committed the 
offence defined in this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 6
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 174, version ID 6, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '175. Omission to produce document to public servant by person. Whoever, being legally 
bound to produce or deliver up any document to any public servant, as such, intentionally omits so to 
produce or deliver up the same, shall be punished with simple imprisonment for a term which may 
extend to one month, or with fine which may extend to 1[one  thousand five hundred rupees], or with 
both ; 
 
legally bound to produce it. or, if the document is to be produced or delivered up to a Court of 
Justice, with simple imprisonment for a term which may extend to six months, or with fine which 
may extend to 1[three thousand rupees], or with both. 
 
Illustration 
 
A, being legally bound to produce a document before a Zila Court, intentionally omits to produce 
the same. A has committed the offence defined in this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 7
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 175, version ID 7, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '176. Omission to give notice or information to public servant by person legally bound to give 
it. Whoever, being legally bound to give any notice or to furnish information on any subject to any 
public servant, as such, intentionally omits to give such notice or to furnish such information in the 
manner and at the time required by law, shall be punished with simple imprisonment for a term which 
may extend to one month, or with fine which may extend to 1[one thousand five hundred rupees], or 
with both; 
 
or, if the notice or information required to be given respects the commission of an offence, or is 
required for the purpose of preventing the commission of an offence, or in order to the apprehension 
of an offender, with simple imprisonment for a term which may extend to six months, or with fine 
which may extend to 1[three thousand rupees], or with both ; 
2[or, if the notice or information required to be given is required by an order passed under sub- 
section (1) of section 565 of the Code of Criminal Procedure, 1898 (V of 1898) with imprisonment of 
either description for a term which may extend to six months, or with fine which may extend to one 
thousand rupees, or with both.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 63
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 176, version ID 63, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '177. Furnishing false information. Whoever, being legally bound to furnish information on any 
subject to any public servant, as such, furnishes, as true, information on the subject which he knows 
or has reason to believe to be false, shall be punished with simple imprisonment for a term which may 
extend to six months, or with fine which may extend to 1[three thousand rupees], or with both ; 
or, if the information which he is legally bound to give respects the commission of an offence, or  
is required for the purpose of preventing the commission of an offence, or in order to the appre- 
hension of an offender, with imprisonment of either description for a term which may extend to two 
years, or with fine, or with both. 
 
1Subs. by Ord. 86 of  02, s.2 and Sch. 1. 
2Added by the Criminal Law Amdt. Act, 1939 (22 of 1939), s. 2. 

Illustrations 
 
(a) A, a landholder, knowing of the commission of a murder within the limits of his estate, willfully 
misinforms the Magistrate of the district that the death has occurred by accident in consequence of 
the bite of a snake. A is guilty of the offence defined in this section. 
 
(b) A, a village watchman, knowing that a considerable body of strangers has passed through his  
village in order to commit in the house of Z, a wealthy merchant residing in a neighbouring place, 
and being bound, under clause 5, section VII, 1Regulation III, 1821, of the Bengal Code, to give 
early and punctual information of the above fact to the officer of the nearest police station, 
willfully misinforms the police-officer that a body of suspicious characters passed through the 
village with a view to commit dacoity in a certain distant place in a different direction. Here A is 
guilty of the offence defined in the later part of this section. 
 
2[Explanation. 
In section 176 and in this section the word “offence” includes any act committed at any 
place out of 3[Pakistan], which, if committed in 3[Pakistan], would be punishable under any of the following 
sections, namely, 302, 304, 382, 392, 393, 394, 395, 396, 397, 398, 399, 402, 435, 436, 449, 450, 457, 458, 
459 and 460 ;  and the word “offender” includes any person who is alleged to have been guilty of any such act.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 85
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 177, version ID 85, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '178. Refusing oath or affirmation when duly required by public servant to make it. Whoever refuses 
to bind himself by an oath 4[or affirmation] to state the truth, when required so to bind himself by a public 
servant legally competent to require that he shall so bind himself, shall be punished with simple imprisonment 
for a term which may extend to six months, or with fine which may extend 5[three thousand rupees], or with 
both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 65
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 178, version ID 65, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '179. Refusing to answer public servant authorized to question. Whoever, being legally bound to state 
the truth on any subject to any public servant, refuses to answer any question demanded of him touching that 
subject by such public servant in the exercise of the legal powers of such public servant, shall be punished with 
simple imprisonment for a term which may extend to six months, or with fine which may extend to 5[three 
thousand rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 17
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 179, version ID 17, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '180. Refusing to sign statement. Whoever, refuses to sign any statement made by him, when required to 
sign that statement by a public servant legally competent to require that he shall sign that statement, shall be 
punished with simple imprisonment for a term which may extend to three months, or with fine which may extend 
to 5[one thousand five hundred rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 50
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 180, version ID 50, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '181. False statement on oath or affirmation to public servant or person authorised to administer an 
oath or affirmation. Whoever, being legally bound by an oath 4[or affirmation] to state the  truth on any 
subject to any public servant or other person authorized by law to administer such oath 4[or affirmation], 
makes, to such public servant or other person as aforesaid, touching that subject, any statement which is false, 
and which he either knows or believes to be false or does not believe to be true, shall be punished with  
imprisonment of either description for a terms which may extend to three years, and shall also be liable to fine. 
 
 
1Rep. by Act 17 of 1862. 
2Explanations ins. by the Indian Criminal Law Amdt. Act, 1894 (3 of 1894), s. 5. 
3Subs. by the Central Laws (Statute Reform) Ordinance, 1960 (21 of 1960), s. 3 and 2nd Sch. (w.e.f. 14t h October, 1955), for “the Provinces and the Capital of 
the Federation” which had been subs. by A.O., 1949, Art. 3(2) and 4, for “British India”. 
4Ins. by the Oaths Act, 1873 (10 of 1873), s. 15. 
5 Subs. by Ord. 86 of 02, s.2 and sch. 1.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 14
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 181, version ID 14, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '1[182. False information with intent to cause public servant to use his lawful power to the injury of 
another person. Whoever gives to any public servant any information which he knows or believes to be false, 
intending thereby to cause, or knowing it to be likely that he will thereby cause, such public servant 
 
(a) to do or omit anything which such public servant ought not to do or omit if the true state of facts 
respecting which such information is given were known by him, or 
(b) to use the lawful power of such public servant to the injury or annoyance of any person, 
shall be punished with imprisonment of either description for a term which may 3[extend to 
(a) seven years in case the offence in which false information is gives in punishable with death; 
 
(b) five years in case the offence in which false information is given is punishable with imprisonment 
for life; or 
 
(c) one-fourth of the longest term of imprisonment or with fine as is provided for the offence in which 
false information is given and such offence is not covered under clause (a) or clause (b).] 
 
Illustrations 
 
(a) A informs a Magistrate that Z, a police-officer, subordinate to such Magistrate, has been guilty of 
neglect of duty or misconduct, knowing such information to be false, and knowing it to be likely 
that the information will cause the Magistrate to dismiss Z. A has  committed the offence defined 
in this section. 
(b) A falsely informs a public servant that Z has contraband salt in a secret place, knowing such 
information to be false, and knowing that it is likely that the consequence of the information will 
be a search of Z’s premises,    attended with annoyance to Z. A has committed the offence defined 
in this section. 
(c) A falsely informs a policeman that he has been assaulted and robbed in the neighbourhood of a 
particular village. He does not mention the name of any person as one of the his assailants, but 
knows it to be likely that in consequence of this information the police will make enquiries and 
institute searches in the village to the annoyance of the villagers or some of them. A has committed 
an offence under this section.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 18
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 182, version ID 18, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '183. Resistance to the taking of property by the lawful authority of a public servant. Whoever offers 
any resistance to the taking of any property by the lawful authority of any public servant, knowing or having 
reason to believe that he is such public servant, sha1l be punished with imprisonment of either description for a 
term which may extend to six months, or with fine which may extend to 2[three thousand rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 113
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 183, version ID 113, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '184. Obstructing sale of property offered for sale by authority of public servant. Whoever 
intentionally obstructs any sale of property offered for sale by the lawful authority of any public servant, as 
such, shall be punished with imprisonment of either description for a term which may extend to one month, or 
with fine which may extend to 2[one thousand five hundred rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 91
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 184, version ID 91, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '185. Illegal purchase or bid for property offered for sale by authority of public servant. Whoever, at 
any sale of property held by the lawful authority of a public servant, as such, purchases or bids for any  
property on account of any person, whether himself or any other, 
 
 
1Subs. by the Indian Criminal Law Amdt. Act, 1895 (3 of 1895), s. 1 for the original s. 182. 
2Subs. by Ord. 86 of 02, s. 2 & Sch. I. 
3Subs. by Act No. IV of 2017. s. 2. 

whom he knows to be under a legal incapacity to purchase that property at that sale, or bids for such 
property not intending to perform the obligations under which he lays himself by such bidding, shall be  
punished with imprisonment of either description for a term which may extend to one month, or with fine which 
may extend to 1[six hundred rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 48
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 185, version ID 48, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '186. Obstructing public servant in discharge of public functions.__ 2[(1)] Whoever voluntarily 
obstructs any public servant in the discharge of his public functions, shall be punished with imprisonment of 
either description for a term which may extend to 2[one year], or with fine which may extend to 2[fifty 
thousand] rupees, or with both. 
 
2[(2) Whoever intentionally hampers, misleads, jeopardizes or defeats an investigation, inquiry or 
prosecution or issues a false or defective report in a case under any law for the time being in force shall be 
punished with imprisonment for a term which may extend to three years or with fine or with both.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 57
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 186, version ID 57, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '187. Omission to assist public servant when bound by law to give assistance. Whoever, being bound 
by law to render or furnish assistance to any public servant in the execution of his public duty, intentionally 
omits to give such assistance, shall be punished with simple imprisonment for a term which may extend to one 
month, or with fine which may extend to 1[six hundred rupees], or with both ; 
and if such assistance be demanded of him by a public servant legally competent to make such demand for 
the purposes of executing any process lawfully issued by a Court of Justice, or of preventing the commission  
of an offence, or of suppressing a riot, or affray, or of apprehending a person charged with or guilty of an 
offence, or of having escaped from lawful custody, shall be punished with simple imprisonment for a term 
which may extend to six months, or with fine which may extend to 1[one thousand five hundred rupees], or with 
both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 10
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 187, version ID 10, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '188. Disobedience to order duly promulgated by public servant. Whoever, knowing that, by an order 
promulgated by a public servant lawfully empowered to promulgate such order, he is directed to abstain from a 
certain act, or to take certain order with certain property in his possession or under his management, disobeys 
such direction, 
 
shall, if such disobedience causes or tends to cause obstruction, annoyance or injury, or risk of obstruction, 
annoyance or injury, to any persons lawfully employed, be punished with simple imprisonment for a term which 
may extend to one month or with fine which may extend to 1[six hundred rupees], or with both ; 
and if such disobedience causes or tends to cause danger to human life, health or safety, or causes or tends 
to cause a riot or affray, shall be punished with imprisonment of either description for a term which may extend 
to six months, or with fine which may extend to 1[three thousand rupees], or with both. 
 
Explanation. 
It is not necessary that the offender should intend to produce harm, or contemplate his 
disobedience as likely to produce harm. It is sufficient that he knows of the order which he disobeys, and that 
his disobedience produces, or is likely to produce, harm. 
 
Illustration 
 
An order is promulgated by a public servant lawfully empowered to promulgate such order, directing that a 
religious procession shall not pass down a certain street. A knowingly disobeys the order, and thereby causes 
danger of riot. A has committed the offence defined in this section. 
 
 
1Subs. by Ord. 86 of 02, s. 2 & Sch. I. 
2Renumber, subs. and added by Act XLIV of 2016, s. 4.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 36
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 188, version ID 36, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '189. Threat of injury to public servant. Whoever holds out any threat of injury to any public 
servant, or to any person in whom he believes that public servant to be interested for the purpose of 
inducing that public servant to do any act, or to forbear or delay to do any act, connected with the 
exercise of the public functions of such public servant, shall be punished with imprisonment of either 
description for a term which may extend to two years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 86
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 189, version ID 86, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '190. Threat of injury to induce person to refrain from applying for protection to public 
servant. Whoever holds out any threat of injury to any person for the purpose of inducing that person 
to refrain or desist from making a legal application for protection against any injury to any public 
servant legally empowered as such to give such protection, or to cause such protection to be given, 
shall be punished with imprisonment of either description for a term which may extend to one year, or 
with fine, or with both. 
 
 
 
CHAPTER XI 
 
OF FALSE EVIDENCE AND OFFENCES AGAINST PUBLIC JUSTICE',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 78
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 190, version ID 78, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '191. Giving false evidence. Whoever being legally bound by an oath or by an express provision 
of law to state the truth, or being bound by law to make a declaration upon any subject, makes any 
statement which is false, and which he either knows or believes to be false or does not believe to be 
true, is said to give false evidence. 
 
Explanation 1. 
otherwise. 
 
Explanation 2. 
A statement is within the meaning of this section, whether it is made verbally or 
 
 
A false statement as to the belief of the person attesting is within the meaning of 
this section, and a person may be guilty of giving false evidence by stating that he believes a thing 
which he does not believe, as well as by stating that he knows a thing which he does not know. 
 
Illustrations 
 
(a) A, in support of a just claim which B has against Z for one thousand rupees, falsely swears 
on a trial that he heard Z admit the justice of B’s claim. A has given false evidence. 
 
(b) A, being bound by an oath to state the truth, states that he believes a certain signature to 
be the handwriting of Z, when he does not believe it to be the handwriting of Z. Here A 
states that which he knows to be false, and therefore gives false evidence. 
 
(c) A, knowing the general character of Z’s handwriting, states that he believes a certain 
signature to be the handwriting of Z ; A in good faith believing it to be so. Here A’s 
statement is merely as to his belief, and is true as to his belief, and therefore, although the 
signature may not be the handwriting of Z. A has not given false evidence. 

(d) A, being bound by an oath to state the truth, states that he knows that Z was at a 
particular place on a particular day, not knowing anything upon the subject. A gives false 
evidence whether Z was at that place on the day named or not. 
 
(e) A, an interpreter or translator, gives or certifies as a true interpretation or translation of a 
statement or document, which he is bound by oath to interpret or translate truly, that 
which is not and which he does not believe to be a true interpretation or translation. A has 
given false evidence.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 108
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 191, version ID 108, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '192. Fabricating false evidence. Whoever causes any circumstance to exist or makes any false 
entry in any book or record, or makes any document containing a false statement, intending that such 
circumstance, false entry or false statement may appear in evidence in a judicial proceeding, or in a 
proceeding taken by law before a public servant as such, or before an arbitrator, and that such 
circumstance, false entry or false statement, so appearing in evidence, may cause any person who in 
such proceeding is to form an opinion upon the evidence, to entertain an erroneous opinion touching 
any point material to the result of such proceeding, is said "to fabricate false evidence ". 
 
Illustrations 
 
(a) A puts jewels into a box belonging to Z, with the intention that they may be found in that 
box, and that this circumstance may cause Z to be convicted of theft. A has fabricated 
false evidence. 
 
(b) A makes a false entry in his shop-book for the purpose of using it as corroborative 
evidence in a Court of Justice. A has fabricated false evidence. 
 
(c) A, with the intention of causing Z to be convicted of a criminal conspiracy, writes a letter 
in imitation of Z''s handwriting, purporting to be addressed to an accomplice in such 
criminal conspiracy, and puts the letter in a place which he knows that the officers of the 
Police are likely to search. A has fabricated false evidence.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 96
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 192, version ID 96, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '193. Punishment for false evidence. Whoever intentionally gives false evidence in any stage of a 
judicial proceeding, or fabricates false evidence for the purpose of being used in any stage of a 
judicial proceeding, shall be punished with imprisonment of either description for a term which may 
extend to seven years, and shall also be liable to fine ; 
 
and whoever intentionally gives or fabricates false evidence in any other case, shall be punished 
with imprisonment of either description for a term which may extend to three years, and shall also be 
liable to fine. 
 
Explanation 1. 
 
Explanation 2. 
A trial before a Court-martial 1* * * is a judicial proceeding. 
 
An investigation directed by law preliminary to a proceeding before a Court of 
Justice, is a stage of a judicial proceeding, though that investigation may not take place before a Court 
of Justice. 
 
2* 
* 
* 
* 
* 
* 
* 
 
1The words "or before a Military Court of Request" were rep. by the Cantonments Act, 1889 (13 of 1889). Act 13 of 1889 was rep. by the Cantonments Act, 1910 (15 of 1910) which in 
turn has been rep. by the Cantonments Act, 1924 (2 of 1924). 
2Illustration omitted by the Federal Laws (Revision and Declaration) Ordinance, 1981 (27 of 1981), s. 3 and II Sch. 

Explanation 3. An investigation directed by a Court of Justice according to law, and conducted under the 
authority of a Court of Justice, is a stage of a judicial proceeding, though that investigation may not take place 
before a Court of Justice. 
 
Illustration 
 
A, in an enquiry before an officer deputed by a Court of Justice to ascertain on the spot the boundaries of 
land, makes on oath a statement which he knows to be false. As this enquiry is a stage of a judicial proceeding, 
A has given false evidence.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 104
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 193, version ID 104, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '194. Giving  or  fabricating  false  evidence  with  intent  to  procure  conviction  of   capital 
offence; Whoever gives or fabricates false evidence, intending thereby to cause, or knowing it to be likely that 
he will thereby cause, any person to be convicted of an offence which is capital 1[by any law for the time being 
in force], shall be punished with 2[imprisonment for life], or with rigorous imprisonment for a term which may 
extend to ten years, and shall also be liable to fine ; 
 
if innocent person be thereby convicted and executed. and if an innocent person be convicted and 
executed in consequence of such false evidence, the person who gives such false evidence shall be punished 
either with death or the punishment hereinbefore described.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 30
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 194, version ID 30, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '195. Giving or fabricating false evidence with intent to procure conviction of offence punishable 
with 3[imprisonment for life or for a term of seven years or upwards]. Whoever gives or fabricates false 
evidence intending thereby to cause, or knowing it to be likely that he will thereby cause, any person to be 
convicted of an offence which l[by any law for the time being in force] is not capital, but punishable with 
2[imprisonment for life], or imprisonment for a term of seven years or upwards, shall be punished as a person 
convicted of that offence would be liable to be punished. 
 
Illustration 
 
A gives false evidence before a Court of Justice, intending thereby to cause Z to be convicted of a 
dacoity. The punishment of dacoity is 2[imprisonment for life], or rigorous imprisonment for a term which 
may extend to ten years, with or without fine. A, therefore, is liable to 4[such imprisonment for life] or 
imprisonment, with or without fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 29
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 195, version ID 29, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '196. Using evidence known to be false. Whoever corruptly uses or attempts to use as true or genuine 
evidence any evidence which he knows to be false or fabricated, shall be punished in the same manner as if he 
gave or fabricated false evidence.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 62
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 196, version ID 62, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '197. Issuing or signing false certificate. Whoever issues or signs any certificate required by law to be 
given or signed, or relating to any fact of which such certificate is by law admissible in evidence, knowing or 
believing that such certificate is false in any material point, shall be punished in the same manner as if he gave 
false evidence.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 101
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 197, version ID 101, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '198. Using as true a certificate known to be false. Whoever corruptly uses or attempts to use any such 
certificate as a true certificate, knowing the same to be false in any material point, shall be punished in the 
same manner as if he gave false evidence. 
 
 
1The original words, "by this Code" have successively been amended by Act 27 of 1870, s. 7, Act 9 of 1890, s. 149, and A. 0., 1949, Sch., to read as above. 
2 Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”. 
3Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2. and Sch., for "transportation or imprisonment". 
4Subs. ibid.. for "such transportation".',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 72
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 198, version ID 72, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '199. False statement made in declaration which is by law receivable as evidence. Whoever, in 
any declaration made or subscribed by him, which declaration any Court of Justice, or any public 
servant or other person, is bound or authorized by law to receive as evidence of any fact, makes any 
statement which is false, and which he either knows or believes to be false or does not believe to be 
true, touching any point material to the object for which the declaration is made or used, shall be 
punished in the same manner as if he gave false evidence.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 73
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 199, version ID 73, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '200. Using as true such declaration knowing it to be false. Whoever corruptly uses or attempts 
to use as true any such declaration, knowing the same to be false in any material point, shall be 
punished in the same manner as if he gave false evidence. 
 
Explanation. 
A declaration which is inadmissible merely upon the ground of some informality, 
is a declaration within the meaning of sections 199 and 200.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 47
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 200, version ID 47, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '201. Causing disappearance of evidence of offence, or giving false information to screen 
offender. Whoever, knowing or having reason to believe that an offence has been committed, causes 
any evidence of the commission of that offence to disappear, with the intention of screening the 
offender from legal punishment, or with that intention gives  any information respecting the offence 
which he knows or believes to be false, 
 
if a capital offence; shall, if the offence which he knows or believes to have been committed is 
punishable with death, be punished with imprisonment of either description for a term which may 
extend to seven years, and shall also be liable to fine ; 
 
if punishable with 1[imprisonment for life]; and if the offence is punishable with 
2[imprisonment for life], or with imprisonment which may extend to ten years shall be punished with 
imprisonment of either description for a term which may extend to three years, and shall also be liable 
to fine ; 
 
if punishable with less than ten years imprisonment. and if the offence is punishable with 
imprisonment for any term not extending to ten years, shall be punished with imprisonment of the 
description provided for the offence, for a term which may extend to one-fourth part of the longest 
term of the imprisonment provided for the offence, or with fine, or with both. 
 
Illustration 
 
A, knowing that B has murdered Z, assists B to hide the body with the intention of screening B 
from punishment. A is liable to imprisonment of either description for seven years, and also to fine. 
 
1Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “Transportation”. 
2Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 93
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 201, version ID 93, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '202. Intentional omission to give information of offence by person bound to inform. Whoever, 
knowing or having reason to believe that an offence has been committed, intentionally omits to give any in- 
formation respecting that offence which he is legally bound to give, shall be punished with imprisonment of 
either description for a term which may extend to six months, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 88
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 202, version ID 88, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '203. Giving false information respecting an offence committed. Whoever, knowing or having reason to 
believe that an offence has been committed, gives any information respecting that offence which he knows or 
believes to be false, shall be punished with imprisonment of either description for a term which may extend to 
two years, or with fine, or with both. 
 
1[Explanation. 
In sections 201 and 202 and in this section the word "offence" includes any act 
committed at any place out of 2[Pakistan], which, if committed in 2[Pakistan], would be punishable under any 
of the following sections, namely, 302, 304, 382, 392, 393, 394 395, 396, 397, 398, 399, 402, 435, 436, 449, 
450, 457, 458, 459 and 460.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 55
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 203, version ID 55, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '204. Destruction of document to prevent its production as evidence. Whoever secretes or destroys any 
document which he may be lawfully compelled to produce as evidence in a Court of Justice, or in any 
proceeding lawfully held before a public servant, as such, or obliterates or renders illegible the whole or any 
part of such document with the intention of preventing the same from being produced or used as evidence 
before such Court or public servant as aforesaid, or after he shall have been lawfully summoned or required to 
produce the same for that purpose, shall be punished with imprisonment of either description for a term which 
may extend to two years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 35
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 204, version ID 35, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '205. False personation for purpose of act or proceeding in suit or prosecution. Whoever falsely 
personates another, and in such assumed character makes any admission or statement, or confesses judgment, 
or causes any process to be issued or becomes bail or security, or does any other act in any suit or criminal 
prosecution, shall be punished with imprisonment of either description for a term which may extend to three 
years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 16
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 205, version ID 16, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '206. Fraudulent removal or concealment of property to prevent its seizure as forfeited or in 
execution. Whoever fraudulently removes, conceals, transfers or delivers to any person any property or any 
interest therein, intending thereby to prevent that property or interest therein from being taken as a forfeiture or 
in satisfaction of a fine, under a sentence which has been pronounced, or which he knows to be likely to be 
pronounced, by a Court of Justice or other competent authority, or from being taken in execution of a decree or 
order which has been made, or which he knows to be likely to be made by a Court of Justice in a civil suit, 
shall be punished with imprisonment of either description for a term which may extend to two years, or with 
fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 97
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 206, version ID 97, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '207. Fraudulent claim to property to prevent its seizure as forfeited or in execution. Whoever 
fraudulently accepts, receives or claims any property or any interest therein, knowing that he has no right or 
rightful claim to such property or interest, or practises any deception touching any right to any property or any 
interest therein, intending thereby to prevent that property or interest therein from being taken as a forfeiture or 
in satisfaction of a fine, under a sentence which has been pronounced, or which he knows to be likely to be 
pronounced by a Court of Justice or other competent authority, or from being taken in execution of a decree or 
order which has been made, or which he knows to be likely to be made by a Court of Justice in a civil suit, 
 
 
1Explanation ins. by the Indian Criminal Law Arndt. Act, 1894 (3 of 1894), s. 7. 
2Subs. by the Central Laws (Statute Reform) Ordinance, 1960 (21 of 1960) s.3  and 2nd Sch. (w.e.f. 14th October, 1955), for "the Provinces and the Capital of the Federation" which had 
been subs. by A. O., 1949, Arts. 3 (2) and 4, for "British India". 

shall be punished with imprisonment of either description for a term which may extend to two years, 
or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 80
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 207, version ID 80, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '208. Fraudulently suffering decree for sum not due. Whoever fraudulently causes or suffers a 
decree or order to be passed against him at the suit of any person for a sum not due, or for a larger 
sum than is due to such person or for any property or interest in property to which such person is not 
entitled, or fraudulently causes or suffers a decree or order to be executed against him after it has  
been satisfied, or for anything in respect of which it has been satisfied, shall be punished with 
imprisonment of either description for a term which may extend to two years, or with fine, or with 
both. 
 
Illustration 
 
A institutes a suit against Z. Z, knowing that A is likely to obtain a decree against him  
fraudulently suffers a judgment to pass against him for a larger amount at the suit of B, who has no 
just claim against him, in order that B, either on his own account or for the benefit of Z, may share in 
the proceeds of any sale of Z''s property which may be made under A''s decree. Z has committed an 
offence under this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 105
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 208, version ID 105, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '209. Dishonestly making false claim in Court. Whoever fraudulently or dishonestly, or with 
intent to injure or annoy any person, makes in a Court of Justice any claim which he knows to be 
false, shall be punished with imprisonment of either description for a term which may extend to two 
years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 110
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 209, version ID 110, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '210. Fraudulently obtaining decree for sum not due. Whoever fraudulently obtains a decree or 
order against any person for a sum not due, or for a larger sum than is due, or for any property or 
interest in property to which he is not entitled, or fraudulently causes a decree or order to be executed 
against any person after it has been satisfied or for anything in respect of which it has been satisfied, 
or fraudulently suffers or permits any such act to be done in his name, shall be punished with 
imprisonment of either description for a term which may extend to two years, or with fine, or with 
both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 67
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 210, version ID 67, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '211. False charge of offence made with intent to injure. Whoever, with intent to cause injury to 
any person, institutes or causes to be instituted any criminal proceeding against that person, or falsely 
charges any person with having committed an offence, knowing that there is no just or lawful ground 
for such proceeding or charge against that person, shall be punished with imprisonment of either 
description for a term which may extend to two years, or with fine, or with both; 
 
and if such criminal proceeding be instituted on a false charge of an offence punishable with 
death, 1[imprisonment for life], or imprisonment for seven years or upwards, shall be punishable with 
imprisonment of either description for a term which may extend to seven years, and shall also be 
liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 114
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 211, version ID 114, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '217. Public servant disobeying direction of law with intent to save person from punishment 
or property from forfeiture. Whoever, being a public servant, knowingly disobeys any direction of 
the law as to the way in which he is to conduct himself as such public servant, intending thereby to 
 
1Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”. 
2Ins. by the Indian Criminal Law Amdt. Act, 1886 (10 of 1886), s. 23. 
3Subs. by the Central Laws (Statute Reform) Ordinance, 1960 (21 of 1960) s.3 and 2nd Sch. (w.e.f 14th October, 1955), for "the Provinces and the Capital of the Federation" which had 
been subs. by A. O., 1949, Arts. 3 (2) and 4, for "British India". 
4The words "or under the Fugitive Offenders Act, 1881," omitted by the Federal Laws (Revision and Declaration) Ordinance, 1981 (27 of 1981), s. 3 and II Sch. 
5Ss. 216A and 216B were ins. by the Indian Criminal Law Amdt. Act 1894 (3 of 1894), s. 8. 

save, or knowing it to be likely that he will thereby save, any person from legal punishment, or 
subject him to a less punishment than that to which he is liable, or with intent to save, or knowing that 
he is likely thereby to save, any property from forfeiture or any charge to which it is liable by law, 
shall be punished with imprisonment of either description for a term which may extend to two years, 
or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 23
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 217, version ID 23, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '218. Public servant framing incorrect record or writing with intent to save person from 
punishment or property from forfeiture. Whoever, being a public servant, and being as such public 
servant, charged with the preparation of any record or other writing, frames that record or writing in a 
manner which he knows to be incorrect, with intent to cause, or knowing it to be likely that he will 
thereby cause, loss or injury to the public or to any person, or with intent thereby to save, or knowing 
it to be likely that he will thereby save, any person from legal punishment, or with intent to save, or 
knowing that he is likely thereby to save, any property from forfeiture or other charge to which it is 
liable by law, shall be punished with imprisonment of either description for a term which may extend 
to three years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 46
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 218, version ID 46, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '219. Public servant in judicial proceeding corruptly  making  report,  etc.,  contrary  to  
law. Whoever, being a public servant, corruptly or maliciously makes or pronounces in any stage of a 
judicial proceeding, any report, order, verdict, or decision which he knows to be contrary to law, shall 
be punished with imprisonment of either description for a term which may extend to seven years, or 
with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 12
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 219, version ID 12, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '220. Commitment for trial or confinement by person having authority who knows that he is 
acting contrary to law. Whoever, being in any office which gives him legal authority to commit 
persons for trial or to confinement, or to keep persons in confinement, corruptly or maliciously 
commits any person for trial or confinement, or keeps any person in confinement, in the exercise of 
that authority, knowing that in so doing he is acting contrary to law, shall be punished with 
imprisonment of either description for a term which may extend to seven years, or with fine, or with 
both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 71
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 220, version ID 71, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '221. Intentional omission to apprehend on the part of public  servant  bound  to 
apprehend. Whoever, being a public servant, legally bound as such public servant to apprehend or to 
keep in confinement any person charged with or liable to be apprehended for an offence, intention- 
ally omits to apprehend such person, or intentionally suffers such person to escape, or intentionally 
aids such person in escaping or attempting to escape from such confinement, shall be punished as 
follows, that is to say: 
 
with imprisonment of either description for a term which may extend to seven years, with or 
without fine, if the person in confinement, or who ought to have been apprehended, was charged  
with, or liable to be apprehended for, an offence punishable with death; or 
 
with imprisonment of either description for a term which may extend to three years, with or 
without fine, if the person in confinement, or who ought to have been apprehended, was charged 

with, or liable to be apprehended for, an offence punishable with l[imprisonment for life] or 
imprisonment for a term which may extend to ten years ; or 
 
with imprisonment of either description for a term which may extend to two years, with or 
without fine, if the person in confinement, or who ought to have been apprehended, was charged  
with, or liable to be apprehended for, an offence punishable with imprisonment for a term less than  
ten years.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 56
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 221, version ID 56, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '222. Intentional omission to apprehend on the part of public servant bound to apprehend 
person under sentence or lawfully committed. Whoever, being a public servant, legally bound as 
such public servant to apprehend or to keep in confinement any person under sentence of a Court of 
Justice for any offence 2[or lawfully committed to custody], intentionally omits to apprehend such 
person, or intentionally suffers such person to escape or intentionally aids such person in escaping or 
attempting to escape from such confinement, shall be punished as follows that is to say : 
 
with 1[imprisonment for life] or with imprisonment of either description for a term which may 
extend to fourteen years, with or without fine, if the person in confinement, or who ought to have 
been apprehended, is under sentence of death; or 
 
with imprisonment of either description for a term which may extend to seven years, with or 
without fine, if the person in confinement, or who ought to have been apprehended, is subject, by a 
sentence of a Court of Justice, or by virtue of a commutation of such sentence, to 1[imprisonment for 
life] 3* * * 4* * * 5* * * or imprisonment for a term of ten years or upwards ; or 
with imprisonment of either description for a term which may extend to three years, or with fine, 
or with both, if the person in confinement, or who ought to have been apprehended is subject, by a 
sentence of a Court of Justice, to imprisonment for a term not extending to ten years 2[or if the  
person was lawfully committed to custody].',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 75
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 222, version ID 75, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '223. Escape from confinement or custody negligently suffered by public servant. Whoever, 
being a public servant legally bound as such public servant to keep in confinement any  person 
charged with or convicted of any offence 2[or lawfully committed to custody], negligently suffers 
such persons to escape from confinement, shall be punished with simple imprisonment for a term 
which may extend to two years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 103
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 223, version ID 103, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '224. Resistance or obstruction by a person to his lawful apprehension. Whoever intentional1y 
offers any resistance or illegal obstruction to the lawful apprehension of himself for any offence with 
which he is charged or of which he has been convicted, or escapes or attempts to escape from any 
custody in which he is lawfully detained for any such offence, shall be punished with imprisonment of 
either description for a term which may extend to two years, or with fine, or with both. 
 
Explanation. 
person 
The punishment in this section is in addition to the punishment for which the 
 
 
 
1 Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”. 
2Ins. by the Indian Penal Code Amdt. Act, 1870 (27 of 1870), s. 8. 
3The words "or penal servitude for life," omitted by the Criminal Law (Extinction of Discriminatory Privileges) Act, 1949 (2 of 1950), Sch. 
4The words "or to transportation" omitted by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch. 
5The words "or penal servitude" omitted by Act 2 of 1950, Sch. 

to be apprehended or detained in custody was liable for the offence with which he was charged, or of 
which he was convicted.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 26
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 224, version ID 26, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '225. Resistance or obstruction to lawful apprehension of another person. Whoever 
intentionally offers any resistance or illegal obstruction to the lawful apprehension of any other 
person for an offence, or rescues or attempts to rescue any other person from any custody in which 
that person is lawfully detained for an offence, shall be punished with imprisonment of either 
description for a term which may extend to two years, or with fine, or with both ; 
 
or, if the person to be apprehended, or the person rescued or attempted to be rescued, is charged 
with or liable to be apprehended for an offence punishable with l[imprisonment for life], or im- 
prisonment for a term which may extend to ten years, shall be punished with imprisonment of either 
description for a term which may extend to three years, and shall also be liable to fine ; 
 
or, if the person to be apprehended or rescued, or attempted to be rescued, is charged with or 
liable to be apprehended for an offence punishable with death, shall be punished with imprisonment  
of either description for a term which may extend to seven years, and shall also be liable to fine ; 
 
or, if the person to be apprehended or rescued, or attempted to be rescued, is liable under the 
sentence of a Court of Justice, or by virtue of a commutation of such a sentence, to l[imprisonment  
for life] 2* * * 3* * or imprisonment, for a term of ten years or upwards, shall be punished with 
imprisonment of either description for a term which may extend to seven years, and shall also be 
liable to fine ; 
 
or, if the person to be apprehended or rescued, or attempted to be rescued, is under sentence of 
death, shall be punished with 1[imprisonment for life] or imprisonment of either description for a term 
not exceeding ten years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 28
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 225, version ID 28, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '4[225A. Omission to apprehend, or sufferance of escape, on part of public servant, in cases 
not otherwise provided for. Whoever, being a public servant legally bound as such public servant to 
apprehend, or to keep in confinement, any person in any case not provided for in section 221, section 
222 or section 223, or in any other law for the time being in force, omits to apprehend that person or 
suffers him to escape from confinement, shall be punished 
 
(a) if he does so intentionally, with imprisonment of either description for a term which may 
extend to three years, or with fine, or with both; and 
 
(b) if he does so negligently, with simple imprisonment for a term which may extend to two 
years, or with fine, or with both. 
 
1 Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”. 
2The words "or to transportation" omitted by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch. 
3The words "penal servitude," omitted by the Criminal Law (Extinction of Discriminatory Privileges) Act, 1949 (2 of 1950), Sch. 
4Subs. by the Indian Criminal Law Amdt. Act, 1886 (10 of 1886), s. 24(1), for the original section 225A, which was previously ins. by Act, 27 of 1870, s.9.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 34
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 225A, version ID 34, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '225B. Resistance or obstruction to lawful apprehension, or escape or rescue in cases not 
otherwise provided for. Whoever, in any case not provided for in section 224 or section 225 or in 
any other law for the time being in force, intentionally offers any resistance or illegal obstruction to 
the lawful apprehension of himself or of any other person, or escapes or attempts to escape from any 
custody in which he is lawfully detained, or rescues or attempts to rescue any other person from any 
custody in which that person is lawfully detained, shall be punished with imprisonment of either 
description for a term which may extend to six months, or with fine, or with both.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 83
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 225B, version ID 83, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '227. Violation of condition of remission of punishment. Whoever, having accepted any 
conditional remission of punishment, knowingly violates any condition on which such remission was 
granted, shall be punished with the punishment to which he was originally sentenced, if he  has 
already suffered no part of that punishment, and if he has suffered any part of that punishment, then 
with so much of that punishment as he has not already suffered.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 107
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 227, version ID 107, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '228. Intentional insult  or  interruption  to  public  servant  sitting  in  judicial  
proceeding. Whoever intentionally offers any insult, or causes any interruption to any public servant, 
while such public servant is sitting in any stage of a judicial proceeding, shall be punished with simple 
imprisonment for a term which may extend to six months, or with fine which may extend to 1[three 
thousand rupees], or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 74
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 228, version ID 74, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '229. Personation of a juror or assessor. Whoever, by personation or otherwise, shall inten- 
tionally cause, or knowingly suffer himself to be returned, empanelled or sworn as a juryman or 
assessor in any case in which he knows that he is not entitled by law to be so returned, empanelled or 
sworn, or knowing himself to have been so returned, empanelled or sworn contrary to jaw, shall 
voluntarily serve on such jury or as such assessor, shall be punished with imprisonment of either 
description for a term which may extend to two years, or with fine, or with both. 
 
 
 
CHAPTER XII 
 
OF OFFENCES RELATING TO COIN AND GOVERNMENT STAMPS 
 
230.“Coin” defined. 2[Coin is metal used for the time being as money, and stamped and issued 
by the authority of some State or Sovereign Power in order to be so used.] 
 
"Pakistan Coin". 3[Pakistan coin is metal stamped and issued by the authority of the 
Government of Pakistan in order to be used as money ; and 
 
 
1Subs. by Ord. 86 of 02, s. 2 and Sch. I. 
2Subs. by the Indian Penal Code Amdt. Act, 1872 (19 of 1872), for the original paragraph. 
3The original paragraph has successively been amended by the Indian Penal Code (Amdt.) Act, 1896 (6 of 1896), s. 1(1), A. O., 1937 and A. O., 1949, Sch., and A.O. 1961, Art. 2 and Sch. 
(w.e.f. 23rd March, 1956), to road as above. 

metal which has been so stamped and issued shall continue to be Pakistan coin for the purposes of 
this Chapter, notwithstanding that it may have ceased to be used as money.] 
 
Illustrations 
 
(a) Cowries are not coin. 
 
(b) Lumps of unstamped copper, though used as money, are not coin. 
 
(c) Medals are not coin, inasmuch as they are not intended to be used as money. 
 
1* 
* 
* 
* 
* 
* 
*',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 33
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 229, version ID 33, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '403. Dishonest misappropriation of property. Whoever dishonestly misappropriates or converts 
to his own use any moveable property, shall be punished with imprisonment of either description for a 
term which may extend to two years, or with fine or with both. 
 
Illustrations 
 
(a) A takes property belonging to Z out of Z’s possession in good faith, believing, at the time 
when he takes it, that the property belongs to himself. A is not guilty of theft; but if A, 
after discovering his mistake, dishonestly appropriates the property to his own use, he is 
guilty of an offence under this section. 
 
1Ins. by the Pakistan Penal Code (Second Amendment) Ordinance, 1981 (30 of 1981), s. 2. 

(b) A, being on friendly terms with Z, goes into Z’s library in Z’s absence and takes away a 
book without Z’s express consent. Here, if A was under the impression, that he had Z’s 
implied consent to take the book for the purpose of reading it, A has not committed theft. 
But if A afterwards sells the book for his own benefit, he is guilty of an offence under this 
section. 
 
(c) A and B, being joint owners of a horse, A takes the horse out of B’s possession, intending 
to use it. Here, as A has a right to use the horse, he does not dishonestly misappropriate it. 
But, if A sells the horse and appropriates the whole proceeds to his own use, he is guilty 
of an offence under this section. 
 
Explanation 1. 
A dishonest misappropriation for a time only is a misappropriation within the 
meaning of this section. 
 
Illustration 
 
A finds a Government promissory note belonging to Z, bearing a blank endorsement. A, knowing 
that the note belongs to Z, pledges it with a banker as a security for a loan, intending at a future time 
to restore it to Z. A has committed an offence under this section. 
 
Explanation 2. 
A person who finds property not in the possession of any other person, and 
takes such property for the purpose of protecting it for, or of restoring it to, the owner, does not take 
or misappropriate it dishonestly, and is not guilty of an offence ; but he is guilty of the offence above 
defined, if he appropriates it to his own use, when he knows or has the means of discovering the 
owner, or before he has used reasonable means to discover and give notice to the owner and has kept 
the property a reasonable time to enable the owner to claim it. 
 
What are reasonable means or what is a reasonable time in such a case, is a question of fact. 
 
It is not necessary that the finder should know who is the owner of the property, or that any 
particular person is the owner of it, it is sufficient if, at the time of appropriating it, he does not 
believe it to be his own property, or in good faith believes that the real owner cannot be found. 
 
Illustrations 
 
(a) A finds a rupee on the high-road, not knowing to whom the rupee belongs. A picks up the 
rupee. Here A has not committed the offence defined in this section. 
 
(b) A finds a letter on the road, containing a bank note. From the direction and contents of the 
letter he learns to whom the note belongs. He appropriates the note. He is guilty of an 
offence under this section. 
 
(c) A finds a cheque payable to bearer. He can form no conjecture as to the person who has 
lost the cheque. But the name of the person, who has drawn the cheque, appears. A  
knows that this person can direct him to the person on whose favour the cheque was 
drawn. A appropriates the cheque without attempting to discover the owner. He is guilty 
of an offence under this section. 

(d) A sees Z drop his purse with money in it. A picks up the purse with the intention of 
restoring it to Z, but afterwards appropriates it to his own use. A has committed an 
offence under this section. 
 
(e) A finds a purse with money, not knowing to whom it belongs; he afterwards discovers that 
it belongs to Z, and appropriates it to his own use. A is guilty of an offence under this 
section. 
 
(f) A finds a valuable ring, not knowing to whom it belongs. A sells it immediately without 
attempting to discover the owner. A is guilty of an offence under this section.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 51
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 403, version ID 51, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '404. Dishonest misappropriation of property possessed by deceased person at the time of his 
death. Whoever dishonestly misappropriates or converts to his own use property, knowing that such 
property was in the possession of a deceased person at the time of that person''s decease and has not 
since been in the possession of any person legally entitled to such possession, shall be punished with 
imprisonment of either description for a term which may extend to three years and shall also be liable 
to fine; and if the offender at the time of such person’s decease was employed by him as a clerk or 
servant, the imprisonment may extend to seven years. 
 
Illustration 
 
Z dies in possession of furniture and money. His servant A, before the money comes into the 
possession of any person entitled to such possession, dishonestly misappropriates it. A has committed 
the offence defined in this section. 
 
Of Criminal Breach of Trust',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 77
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 404, version ID 77, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '405. Criminal breach of trust. Whoever, being in any manner entrusted with property or with 
any dominion over property, dishonestly misappropriates or converts to his own use that property, or 
dishonestly uses or disposes of that property in violation of any direction of law prescribing the mode 
in which such trust is to be discharged, or of any legal contract, express or implied, which he has 
made touching the discharge of such trust, or wilfully suffers any other person so to do, commits 
“criminal breach of trust”. 
 
Illustrations 
 
(a) A, being executor to the will of a deceased person, dishonestly disobeys the law which 
directs him to divide the effects according to the will, and appropriates them to his own 
use. A has committed criminal breach of trust. 
 
(b) A is a warehouse-keeper. Z, going on a journey, entrusts his furniture to A, under a 
contract that it shall be returned on payment of a stipulated sum for warehouse-room. A 
dishonestly sells the goods. A has committed criminal breach of trust. 

(c) A, residing in 1[Dacca], is agent for Z, residing at 2[Lahore]. There is an  express or 
implied contract between A and Z, that all sums remitted by Z to A shall be  invested by 
A, according to Z’s direction. Z, remits a lakh of rupees to A, with directions to A to 
invest the same in Company’s paper. A dishonestly disobeys the directions and employs 
the money in his own business. A has committed criminal breach of trust. 
 
(d) But if A, in the last illustration, not dishonestly but in good faith, believing that it will be 
more for Z’s advantage to hold shares in the Bank of Bengal, disobeys Z’s directions, and 
buys shares in the Bank of Bengal, for Z, instead of buying Company’s paper, here, 
though Z should suffer loss, and should be entitled to bring a civil action against A, on 
account of that loss, yet A, not having acted dishonestly, has not committed criminal 
breach of trust. 
 
(e) A, a revenue-officer, is entrusted with public money and is either directed by law, or 
bound by a contract, express or implied, with the Government, to pay into a certain 
treasury all the public money which he holds. A dishonestly appropriates the money. A 
has committed criminal breach of trust. 
 
(f) A, a carrier, is entrused by Z with property to be carried by land or by water. A dishonestly 
misappropriates the property. A has committed criminal breach of trust.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 59
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 405, version ID 59, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '406. Punishment for criminal breach of trust. Whoever commits criminal breach of trust shall 
be punished with imprisonment of either description for a term which may extend to 3[seven] years, 
or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 76
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 406, version ID 76, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '407. Criminal breach of trust by carrier, etc. Whoever, being entrusted with property as a 
carrier, wharfinger or warehouse-keeper, commits criminal breach of trust in respect of such property, 
shall be punished with imprisonment or either description for a term which may extend to seven 
years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 4
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 407, version ID 4, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '408. Criminal breach of trust by clerk or servant. Whoever, being a clerk or servant or 
employed as a clerk or servant, and being in any manner entrusted in such capacity with property, or 
with any dominion over property, commits criminal breach of trust in respect of that property, shall be 
punished with imprisonment of either description for a term which may extend to seven years, and 
shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 31
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 408, version ID 31, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '409. Criminal breach of trust by public servant, or by banker, merchant or agent. Whoever, 
being in any manner entrusted with property, or with any dominion over property in his capacity of a 
public servant or in the way of his business as a banker, merchant, factor, broker, attorney or agent, 
commits criminal breach of trust in respect of that property, shall be punished with 4[imprisonment  
for life], or with imprisonment of either description for a term which may extend to ten years, and 
shall also be liable to fine. 
 
1Subs. by the Federal Laws Revision and Declaration Act, 1951 (26 of 1951), s. 4 and III Sch., for “Calcutta”. 
2Subs. ibid., for “Delhi”. 
3Subs. by Criminal Law (Amendment) Ordinance, 1981 (33 of 1981), s.2, for “three”. 
4Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”. 

Of the Receiving of Stolen Property',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 82
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 409, version ID 82, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '410. Stolen property. Property, the possession whereof has been transferred by theft, or by 
extortion, or by robbery, and property which has been criminally misappropriated or in respect of 
which 1* * * criminal breach of trust has been committed, is designated as “stolen property”, 
2[whether the transfer has been made, or the misappropriation or breach of trust has been committed, 
within or without 3[Pakistan]]. But, if such property subsequently comes into the possession of a 
person legally entitled to the possession thereof, it then ceases to be stolen property.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 49
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 410, version ID 49, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '411. Dishonestly receiving stolen property. Whoever dishonestly receives or retains any stolen 
property, knowing or having reason to believe the same to be stolen property, shall be punished with 
imprisonment of either description for a term which may extend to three years, or with fine, or with 
both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 100
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 411, version ID 100, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '412. Dishonestly receiving property stolen in the commission of a decoity. Whoever 
dishonestly receives or retains any stolen property, the possession whereof he knows or has reason to 
believe to have been transferred by the commission of decoity, or dishonestly receives from a person, 
whom he knows or has reason to believe to belong or to have belonged to a gang of dacoits, property 
which he knows or has reason to believe to have been stolen, shall be punished with 4[imprisonment 
for life], or with rigorous imprisonment for a term which may extend to ten years, and shall also be 
liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 111
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 412, version ID 111, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '413. Habitually dealing in stolen property. Whoever habitually receives or deals in property 
which he knows or has reason to believe to be stolen property, shall be punished with 4[imprisonment 
for life], or with imprisonment of either description for a term which may extend to ten years, and 
shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 116
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 413, version ID 116, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '414. Assisting in concealment of stolen property. Whoever voluntarily assists in concealing or 
disposing of or making away with property which he knows or has reason to believe to be stolen 
property, shall be punished with imprisonment of either description for a term which may extend to 
three years, or with fine, or with both. 
 
Of Cheating',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 13
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 414, version ID 13, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '415. Cheating. Whoever, by deceiving any person, fraudulently or dishonest1y induces the 
person so deceived to deliver any property to any person, or to consent that any person shall retain 
any property, or intentionally induces the person so deceived to do or omit to do anything which he 
would not do or omit if he were not so deceived, and which act or omission causes or is likely to  
cause damage or harm to that person 5[or any other person] in body, mind, reputation or property, is 
said to “cheat”. 
 
1The word “the” before the words “offence of” was rep. by the Amending Act, 1891 (12 of 1891), and the words “offence of” were rep. by s. 9 of the Indian Penal Code Amdt. Act, 1882 
(8 of 1882). 
2Ins. by Act 8 of 1882, s. 9. 
3Subs. by the Central Laws (Statute Reform) Ordinance, 1960 (21 of 1960), s. 3 and 2nd Sch., (w.e.f. 14th October, 1955), for “the Provinces and the Capital of the Federation” which had 
been subs. by A. O., 1949, Arts. 3(2) and 4, for “British India”. 
4 Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”. 
5Ins. by the Pakistan Penal Code (Amdt.) Ordinance, 1980 (41 of 1980), s.2. 

Explanation. 
section. 
A dishonest concealment of facts is a deception within the meaning of this 
 
 
Illustrations 
 
(a) A, by falsely pretending to be in the Civil Service, intentionally deceives Z, and thus 
dishonestly induces Z to let him have on credit goods for which he does not mean, to pay. 
A cheats. 
 
(b) A, by putting a counterfeit mark on an article, intentionally deceives Z into a belief that 
this article was made by a certain celebrated manufacturer, and thus dishonestly induces 
Z to buy and pay for the article. A cheats. 
 
(c) A, by exhibiting to Z a false sample of an article, intentionally deceives Z into believing 
that the article corresponds with the sample, and thereby dishonestly induces Z to buy  
and pay for the article. A cheats. 
 
(d) A, by tendering in payment for an article a bill on a house with which A keeps no money, 
and by which A expects that the bill will be dishonoured, intentionally deceives Z, and 
thereby dishonestly induces Z to deliver the article, intending not to pay for it. A cheats. 
 
(e) A, by pleading as diamonds articles, which he knows are not diamonds intentionally 
deceives Z, and thereby dishonestly induces Z to lend money. A cheats. 
 
(f) A, intentionally deceives Z into a belief that A means to repay any money that Z may lend 
to him and thereby dishonestly induces Z to lend him money, A not intending to repay it. 
A cheats. 
 
(g) A intentionally deceives Z into a belief that A means to deliver to Z a certain quantity of 
indigo plant which he does not intend to deliver, and thereby dishonestly induces Z to 
advance money upon the faith of such delivery. A cheats ; but if A, at the time of 
obtaining the money, intends to deliver the indigo plant, and afterwards breaks his 
contract and does not deliver it, he does not cheat, but is liable only to a civil action for 
breach of contract. 
 
(h) A intentionally deceives Z into a belief that A has performed A’s part of a contract made 
with Z, which he has not performed, and thereby dishonestly induces Z to pay money. A 
cheats. 
 
(i) A sells and conveys an estate to B. A, knowing that in consequence of such sale he has no 
right to the property, sells or mortgages the same to Z, without disclosing the fact of the 
previous sale and conveyance to B, and receives the purchase or mortgage money from Z. 
A cheats.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 79
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 415, version ID 79, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '416. Cheating by personation. A person is said to “cheat by personation” if he cheats by 
pretending to be some other person, or by knowingly  substituting one person for another, or 
representing that he or any other person is a person other than he or such other person really is. 

Explanation. 
person. 
The offence is committed whether the individual personated is a real or imaginary 
 
 
Illustrations 
 
(a) A cheats by pretending to be a certain rich banker of the same name. A cheats by 
personation. 
 
(b) A cheats by pretending to be B, a person who is deceased. A cheats by personation.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 38
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 416, version ID 38, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '417. Punishment for cheating. Whoever cheats shall be punished with imprisonment of either 
description for a term which may extend to one year, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 94
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 417, version ID 94, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '418. Cheating with knowledge that wrongful loss may ensue to person whose interest 
offender is bound to protect. Whoever cheats with the knowledge that he is likely thereby to cause 
wrongful loss to a person whose interest in the transaction to which the cheating relates, he was 
bound either by law, or by legal contract, to protect, shall be punished with imprisonment of either 
description for a term which may extend to three years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 8
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 418, version ID 8, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '419. Punishment for  cheating by personation. Whoever cheats by personation shall be 
punished with imprisonment of either description for a term which may extend to l[seven] years, or 
with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 64
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 419, version ID 64, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '420. Cheating and dishonestly inducing delivery of property. Whoever cheats and thereby 
dishonestly induces the person deceived to deliver any property to any person, or to make, alter or 
destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which 
is capable of being converted into a valuable security, shall be punished with imprisonment of either 
description for a term which may extend to seven years, and shall also be liable to fine. 
 
Of Fraudulent Deeds and Dispositions of Property',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 66
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 420, version ID 66, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '463. Forgery. Whoever makes any false document or part of a document, with intent to cause damage or 
injury, to the public or to any person, or to support any claim or title, or to cause any person to part with 
property, or to enter into any express or implied contract, or with intent to commit fraud or that fraud may be 
committed, commits forgery.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 42
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 463, version ID 42, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '464. Making a false document. A person is said to make a false document 
 
Firstly. 
Who dishonestly or fraudulently makes, signs, seals or executes a document or part of a 
document, or makes any mark denoting the execution of a document with the intention of causing it to be 
believed that such document or part of a document was made, signed, sealed or executed by or by the authority 
of a person by whom or by whose authority he knows that it was not made, signed, sealed or executed, or at a 
time at which he knows that it was not made, signed, sealed or executed ; or 
 
Secondly. 
Who, without lawful authority, dishonestly or fraudulently, by cancellation or otherwise, alters 
a document in any material part thereof, after it has been made or executed either by himself or by any other 
person, whether such person be living or dead at the time of such alteration ; or 
 
Thirdly. 
Who dishonestly or fraudulently causes any person to sign, seal, execute or alter a document, 
knowing that such person by reason of unsoundness of mind or intoxication cannot, or that by reason of 
deception practised upon him, he does not know the contents of the document or the nature of the alteration. 
 
Illustrations 
 
(a) A has a letter of credit upon B for rupees 10,000, written by Z. A, in order to defraud B, adds a 
cipher to the 10,000 and makes the sum 1,00,000, intending that it may be believed by B that Z so 
wrote the letter. A has committed forgery. 
 
(b) A, without Z’s authority, affixes Z''s seal to a document purporting to be a conveyance of an estate 
from Z to A, with the intention of selling the estate to B and thereby of obtaining from B the 
purchase-money. A has committed forgery. 
 
(c) A picks up a cheque on a banker signed by B, payable to bearer, but without any sum having been 
inserted in the cheque. A fraudulently fills up the cheque by inserting the sum of ten thousand 
rupees. A commits forgery. 
 
(d) A leaves with B, his agent, a cheque on a banker, signed by A, without inserting the sum payable and 
authorizes B to fill up the cheque by inserting a sum not exceeding ten thousand rupees for the 
purpose of making certain payments. B fraudulently fills up the cheque by inserting the sum of 
twenty thousand rupees. B commits forgery. 
 
(e) A draws a bill of exchange on himself in the name of B without B’s authority, intending to discount it 
as a genuine bill with a banker and intending to take up the bill on its maturity. Here, as A draws the 
bill with intent to deceive the banker by leading him to suppose that he had the security of B, and 
thereby to discount the bill, A is guilty of forgery. 
 
(f) Z’s will contains these words-"I direct that all my remaining property be equally divided between A, 
B and C." A dishonestly scratches out B’s name, intending that it may be believed that the whole 
was left to himself and C. A has committed forgery. 
 
(g) A endorses a Government promissory note and makes it payable to Z or his order by writing on the 
bill the words “Pay to Z or his order” and signing the endorsement. B dishonestly erases the words 
“Pay to Z or his order” and thereby converts the special endorsement into a blank endorsement. B 
commits forgery. 

(h) A sells and conveys an estate to Z. A afterwards, in order to defraud Z of his estate executes a 
conveyance of the same estate to B, dated six months earlier than the date of the conveyance to Z, 
intending it to be believed that he had conveyed the estate to B before he conveyed it to Z. A has 
committed forgery. 
 
(i) Z dictates his will to A. A intentionally writes down a different legatee from the  legatee named by 
Z, and by representing to Z that he has prepared the will according to his instructions, induces Z to 
sign the will. A has committed forgery. 
 
(j) A writes a letter and signs it with B’s name without B''s authority, certifying that A is a man of good 
character and in distressed circumstances from unforeseen misfortune, intending by means of such 
letter to obtain alms from Z and other persons. Here, as A made a false document in order to 
induce Z to part with property. A has committed forgery. 
 
(k) A without B’s authority writes a letter and signs it in B’s name certifying to A’s character, intending 
thereby to obtain employment under Z. A has committed forgery inasmuch as he intended to 
deceive Z by the forged certificate, and thereby to induce Z to enter into an express or implied 
contract for service. 
 
Explanation 1. 
A man’s signature of his own name may amount to forgery. 
 
Illustrations 
 
(a) A signs his own name to a bill of exchange, intending that it may be believed that the bill was  
drawn by another person of the same name. A has committed forgery. 
 
(b) A writes the word “accepted” on a piece of paper and signs it with Z’s name, in order that B may 
afterwards write on the paper a bill of exchange drawn by B upon Z, and negotiate the bill as 
though it had been accepted by Z. A is guilty of forgery ; and if B, knowing the fact, draws the bill 
upon the paper pursuant to A’s intention, B is also guilty of forgery. 
 
(c) A picks up a bill of exchange payable to the order of a different person of the same name. A 
endorses the bill in his own name, intending to cause it to be believed that it was endorsed by the 
person to whose order it was payable, here A has committed forgery. 
 
(d) A purchases an estate sold under execution of a decree against B. B after the seizure of the estate, 
in collusion with Z, executes a lease of the estate to Z at a nominal rent and for a long period and 
dates the lease six months prior to the seizure, with intent to defraud A, and to cause it to be 
believed that the lease was granted before the seizure. B, though he executes the lease in his own 
name, commits forgery by antedating it. 
 
(e) A, a trader, in anticipation of insolvency, lodges effects with B for A’s benefit, and with intent to 
defraud his creditors ; and in order to give a colour to the transaction, writes a promissory note 
binding himself to pay to B a sum for value received, and antedates the note, intending that it may 
be believed to have been made before A was on the point of insolvency. A has committed forgery 
under the first head of the definition. 
 
Explanation 2. The  making  of  a  false  document in the name of a fictitious person, intending it to be 
believed that the document was made by a real person, or in the name of a deceased person, intending it to be 
believed that the document was made by the person in his life time, may amount to forgery. 

Illustration 
 
A draws a bill of exchange upon a fictitious person, and fraudulently accepts the bill in the name 
of such fictitious person with intent to negotiate it. A commits forgery.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 69
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 464, version ID 69, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '465. Punishment for forgery. Whoever commits forgery shall be punished with imprisonment of 
either description for a term which may extend to two years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 22
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 465, version ID 22, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '466. Forgery of record of Court or of public register, etc. Whoever forges a document, 
purporting to be a record or proceeding of or in a Court of Justice, or a register of birth, baptism, 
marriage or burial, or a register kept by a public servant as such, or a certificate or document 
purporting to be made by a public servant in his official capacity, or an authority to institute or defend 
a suit, or to take any proceedings therein, or to confess judgment, or a power of attorney, shall be 
punished with imprisonment of either description for a term which may extend to seven years, and 
shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 61
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 466, version ID 61, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '467. Forgery for valuable security will, etc. Whoever forges a document which purports to be a 
valuable security or a will, or an authority to adopt a son, or which purports to give authority to any 
person to make or transfer any valuable security, or to receive the principal, interest or dividends 
thereon, or to receive or deliver any money, moveable property, or valuable security, or any  
document purporting to be an acquittance or receipt acknowledging the payment of money, or an 
acquittance or receipt for the delivery of any moveable property or valuable security, shall be 
punished with 1[imprisonment for life], or with imprisonment of either description for a term which 
may extend to ten years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 52
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 467, version ID 52, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '468. Forgery for purpose of cheating. Whoever commits forgery, intending that the document 
forged shall be used for the purpose of cheating, shall be punished with imprisonment of either 
description for a term which may extend to seven years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 2
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 468, version ID 2, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '469. Forgery for purpose of harming reputation. Whoever commits forgery, intending that the 
document forged shall harm the reputation of any party, or knowing that it is likely to be used for that 
purpose, shall be punished with imprisonment of either description for a term which may extend to 
three years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 25
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 469, version ID 25, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '470. Forged document. A false document made wholly or in part by forgery is designated “a 
forged document” .',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 89
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 470, version ID 89, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '471. Using as genuine a forged document. Whoever fraudulently or dishonestly uses as genuine 
any document which he knows or has reason to believe to be a forged document, shall be punished in 
the same manner as if he had forged such document.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 24
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 471, version ID 24, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '472. Making or possessing counterfeit seal, etc., with intent to commit forgery punishable 
under section 467. Whoever makes or counterfeits any seal, plate or other instrument for making an 
impression, intending that the same shall be used for the purpose of committing any forgery which 
would be punishable under section 467 of this Code, or, with such intent, has in his possession any 
such seal, plate or other instrument, knowing the same to be counterfeit, shall be punishable with 
1[imprisonment for life], or with imprisonment of either description for a term which may extend to 
seven years, and shall also be liable to fine. 
 
1Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 106
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 472, version ID 106, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '473. Making or possessing counterfeit seal, etc., with intent to commit forgery punishable 
otherwise. Whoever makes or counterfeits any seal, plate or other instrument for making an 
impression, intending that the same shall be used for the purpose of committing any forgery which 
would be punishable under any section of this chapter other than section 467, or, with such intent, has 
in his possession any such seal, plate or other instrument, knowing the same to be counterfeit, shall be 
punished with imprisonment of either description for a term which may extend to seven years, and 
shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 1
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 473, version ID 1, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '474. Having possession of document described in section 466 or 467, knowing it to be forged 
and intending to use it as genuine. Whoever has in his possession any document, knowing the same 
to be forged, and intending that the same shall fraudulently or dishonestly be used as genuine, shall, if 
the document is one of the description mentioned in section 466 of this Code, be punished with 
imprisonment of either description for a term which may extend to seven years, and shall also be 
liable to fine ; and if the document is one of the description mentioned in section 467, shall be 
punished with 1[imprisonment for life],or with imprisonment of either description, for a term which 
may extend to seven years, and shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 43
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 474, version ID 43, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '475. Counterfeiting device or mark used for authenticating documents described in section 
467, or possessing counterfeit marked material. Whoever counterfeits upon, or in the substance of, 
any material, any device or mark used for the purpose of a authenticating any document described in 
section 467 of this Code, intending that such device or mark shall be used for the purpose of giving 
the appearance of authenticity to any document then forged or thereafter to be forged on such 
material, or who, with such intent, has in his possession any material upon or in the substance of 
which any such device or mark has been counterfeited, shall be punished with 1[imprisonment for 
life], or with imprisonment of either description for a term which may extend to seven years, and shall 
also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 44
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 475, version ID 44, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '476. Counterfeiting device or mark used for authenticating, documents other than those 
described in section 467, or possessing counterfeit marked material. Whoever counterfeits upon, 
or in the substance of, any material, any device or mark used for the purpose of authenticating any 
document other than the documents described in section 467 of this Code, intending that such device 
or mark shall be used for the purpose of giving the appearance of authenticity to any document then 
forged or thereafter to be forged on such material, or who, with such intent, has in his possession any 
material upon or in the substance of which any such device or mark has been counterfeited, shall be 
punished with imprisonment of either description for a term which may extend to seven years, and 
shall also be liable to fine.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 15
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 476, version ID 15, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '477. Fraudulent cancellation, destruction, etc., of will, authority to adopt, or valuable 
security. Whoever fraudulently or dishonestly, or with intent to cause damage or injury to the public 
or to any person, cancels, destroys or defaces, or attempts to cancel, destroy or deface, or secretes or 
attempts to secrete any document which is or purports to be a will, or an authority to adopt a son, or 
any valuable security, or commits mischief in  respect to such document, shall be punished 
withl[imprisonment for life], or with imprisonment of either description for a term which may extend 
to seven years, and shall also be liable to fine. 
 
1Subs. by the Law Reforms Ordinance, 1972 (12 of 1972), s. 2 and Sch., for “transportation for life”.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 60
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 477, version ID 60, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '1[477A. Falsification of accounts. Whoever, being a clerk, officer or servant, or employed or 
acting in the capacity of a clerk, officer or servant, wilfully, and with intent to defraud, destroys, 
alters, mutilates or falsifies any book, paper, writing, valuable security or account which belongs to or 
is in the possession of his employer, or has been received by him for or on behalf of his employer, or 
wilfully, and with intent to defraud, makes or abets the making of any false entry in, or omits or alters 
or abets the omission or alteration of any material particular from or in, any such book, paper, writing, 
valuable security or account, shall be punished with imprisonment of either description for a term 
which may extend to seven years, or with fine, or with both. 
 
Explanation. 
It shall be sufficient in any charge under this section to allege a general intent to 
defraud without naming any particular person intended to be defrauded or specifying any particular 
sum of money intended to be the subject of the fraud, or any particular day on which the offence was 
committed.] 
 
Of Trade, Property and Other Marks 
 
2[3[ 478. Trade mark. A mark used for denoting that goods are the manufacture or merchandise 
of a particular person is called a trade mark, and for the purpose of this Code the expression “trade 
mark” includes any trade mark which is registered in the register of trade marks kept under the Trade 
Marks Act, 1940 (V of 1940).]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 99
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 477A, version ID 99, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '3[489F. Dishonestly issuing a cheque. 
Whoever dishonestly issues a cheque towards re-payment of  a 
loan or fulfillment of an obligation which is dishonoured on presentation, shall be punishable with imprisonment 
which may extend to three years, or with fine, or with both, unless he can establish, for which the burden of 
proof shall rest on him, that he had made arrangements with his bank to ensure that the cheque would be 
honoured and that the bank was at fault in not honouring the cheque.]',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 41
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 489F, version ID 41, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '499. Defamation. Whoever by words either spoken or intended to be read, or by signs or by 
visible representations, makes or publishes any imputation concerning any person intending to harm, 
or knowing or having reason to believe that such imputation will harm, the reputation of such person, 
is said, except in the cases hereinafter excepted, to defame that person 1[.] 
1* 
* 
*  
* 
 
* 
 
* 
 
* 
 
Explanation 1. 
It  may  amount  to  defamation  to impute anything to a deceased person, if the 
imputation would harm the reputation of that person if living, and is intended to be hurtful to the 
feelings of his family or other near relatives. 
 
Explanation 2. 
It may amount to defamation to make an imputation concerning a company or 
an association or collection of persons as such. 
 
Explanation 3. 
to defamation. 
 
Explanation 4. 
 An imputation in the form of an alternative or expressed ironically, may amount 
 
 
No  imputation  is  said  to  harm a  person’s  reputation,  unless that imputation 
directly or indirectly, in the estimation of others, lowers the moral or intellectual character of that 
person, or lowers the character of that person in respect of his caste or of his calling, or lowers the 
credit of that person, or causes it to be believed that the body of that person is in a loathsome state, or 
in a state generally considered as disgraceful. 
 
Illustrations 
 
(a) A says-“Z is an honest man ; he never stole B’s watch” ; intending to cause it to be 
believed that Z did steal B''s watch. This is defamation, unless it fall within one of the 
exceptions. 
 
(b) A is asked who stole B’s watch. A points to Z, intending to cause it to be believed that Z 
stole B’s watch. This is defamation, unless it fall within one of the exceptions. 
 
(c) A draws a picture of Z running away with B’s watch, intending it to be believed that Z 
stole B’s watch. This is defamation, unless it fall within one of the exceptions. 
 
First Exception. Imputation of truth which public good requires to be made  or  published. 
It is not defamation to impute anything which is true concerning any person, if it be for the public good 
that the imputation should be made or published. Whether or not it is for the public good is a question 
of fact. 
 
1Subs. and omitted by Act IV of 1986, s.2. 

Second Exception. Public conduct of public servants.__ It is not defamation to express in good 
faith any opinion whatever respecting the conduct of a public servant in the discharge of his public 
functions, or respecting his character, so far as his character appears in that conduct, and no further. 
 
Third Exception. Conduct of any person touching any public question. 
It is not defamation 
to express in good faith any opinion whatever respecting the conduct of any person touching any 
public question, and respecting his character, so far as his character appears in that conduct, and no 
further. 
 
Illustration 
 
It is not defamation in A to express in good faith any opinion whatever respecting Z’s conduct in 
petitioning Government on a public question in signing or requisition for a meeting on a public 
question, in presiding or attending at such meeting, in forming or joining any society which invites the 
public support, in voting or canvassing for a particular candidate for any situation in the efficient 
discharge of the duties of which the public is interested. 
 
Fourth Exception. Publications of reports of proceedings of Courts. 
It is not defamation to 
publish a substantially true report of the proceedings of a Court of Justice, or of the result of any such 
proceedings. 
 
Explanation. 
A Justice of the Peace or other officer holding an enquiry in open Court 
preliminary to a trial in a Court of Justice, is a Court within the meaning of the above section. 
 
Fifth  Exception.   Merits  of  case   decided  in  Court   or   conduct of  witnesses  and  others 
concerned. 
It is not defamation to express in good faith any opinion whatever respecting the merits 
of any case, civil or criminal, which has been decided by a Court of Justice, or respecting the conduct 
of any person as a party, witness or agent, in any such case, or respecting the character of such person, 
as far as his character appears in that conduct, and no further. 
 
Illustrations 
 
(a) A says-“I think Z’s evidence on that trial is so contradictory that he must be stupid or 
dishonest.” A is within this exception if he says this in good faith, inasmuch as the opinion 
which he expresses respects Z’s character as it appears in Z’s conduct as a witness, and  no 
further. 
 
(b) But if A says-“I do not believe what Z asserted at that trial because I know him to be a man 
without veracity”. A is not within this exception, inasmuch as the opinion which he 
expresses of Z’s character, is an opinion not founded on Z’s conduct as a witness. 
 
Sixth Exception. Merits of public performance. 
It is not defamation to express in good faith 
any opinion respecting the merits of any performance which its author has submitted to the judgment 
of the public, or respecting the character of the author so far as his character appears in such 
performance, and no further. 

Explanation. 
A performance may be submitted to the judgment of the public expressly or by 
acts on the part of the author which imply such submission to the judgment of the public. 
 
Illustrations 
 
(a) A person who publishes a book, submits that book to the judgment of the public. 
 
(b) A person who makes a speech in public, submits that speech to the judgment of the public. 
 
(c) An actor or singer who appears on a public stage, submits his acting or singing to the 
judgment of the public. 
 
(d) A says of a book published by Z-“Z’s book is foolish : Z must be a weak man. Z’s book is 
indecent ; Z must be a man of impure mind.” A is within this exception, if he says this in 
good faith, inasmuch as the opinion which he expresses of Z respects Z’s character only so 
far as it appears in Z’s book, and no further. 
 
(e) But if A says-“I am not surprised that Z’s book is foolish and indecent, for he is a weak man 
and a libertine.” A is not within this exception, inasmuch as the opinion which he expresses 
of Z’s character is an opinion not founded on Z’s book. 
 
Seventh Exception.  Censure  passed in good faith by  person  having  lawful  authority  over 
another. 
It is not defamation in a person having over another any authority, either conferred by law 
or arising out of a lawful contract made with that other, to pass in good faith any censure on the 
conduct of that other in matters to which such lawful authority relates. 
 
Illustration 
 
A Judge censuring in good faith the conduct of a witness, or of an officer of the Court ; a head of 
a department censuring in good faith those who are under his orders ; a parent censuring in good faith 
a child in the presence of other children ; a schoolmaster, whose authority is derived from a parent, 
censuring in good faith a pupil in the presence of other pupils ; a master censuring a servant in good 
faith for remissness in service ; a banker censuring in good faith the cashier of his bank for the 
conduct of such cashier as such cashier-are within this exception. 
 
Eighth  Exception.  Accusation  preferred  in  good  faith  to  authorized  person. 
It is not 
defamation to prefer in good faith an accusation against any person to any of those who have lawful 
authority over that person with respect to the subject matter of accusation. 
 
Illustration 
 
If A in good faith accuses Z before a Magistrate ; if A in good faith complains of the conduct of  
Z, a servant, to Z’s master ; if A in good faith complains of the conduct of Z, a child, to Z’s father-A is 
within this exception. 

Ninth Exception. Imputation made  in good faith by  person for  protection of his  or  other’s 
interest. 
It is not defamation to make an imputation on the character of another, provided that the 
imputation be made in good faith for the protection of the interest of the person making it, or of any 
other person, or for the public good. 
 
Illustrations 
 
(a) A, a shopkeeper, says to B, who manages his Business-“Sells nothing to Z unless he pays 
you ready money, for I have no opinion of his honesty.” A is within the exception, if he has 
made this imputation on Z in good faith for the protection of his own interests. 
(b) A, a Magistrate, in making a report to his own superior officer, casts an imputation on the 
character of Z. Here, if the imputation is made in good faith, and for the public good. A is 
within the exception. 
 
Tenth Exception.  Caution  intended  for  good  of  person  to  whom conveyed  or  for public 
good. 
It is not defamation to convey a caution, in good faith, to one person against  another, 
provided that such caution be intended for the good of the person to whom it is conveyed, or of some 
person in whom that person is interested, or for the public good. 
 
1500. Punishment for defamation. Whoever defames another shall be punished with simple 
imprisonment for a term which may extend to two years, or with fine, or with both 2[:] 
2[Provided that the originator of the defamatory imputation shall be punished with imprisonment 
of either description for a term which may extend to five years, or with fine which shall not be less 
than one hundred thousand rupees, or with both. 
 
Explanation . 
“Originator” means the initiator of a defamatory imputation.] 
 
3* 
* 
* 
* 
* 
* 
* 
1501. Printing or engraving matter known to be defamatory. Whoever prints or engraves any 
matter, knowing or having good reason to believe that such matter is defamatory of any person, shall 
be punished with simple imprisonment for a term which may extend to two years, or with fine, or with 
both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 53
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 499, version ID 53, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '502. Sale of printed or engraved substance containing defamatory matter. Whoever sells or 
offers for sale any printed or engraved substance containing defamatory matter, knowing that it 
contains such matter, shall be punished with simple imprisonment for a term which may extend to two 
years, or with fine, or with both.',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 81
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 502, version ID 81, affected rows: %',
            affected;
    END IF;
END
$import$;


DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = '2[502A. Trial of offences under this 
Chapter. 
Notwithstanding anything contained in the Code 
of Criminal Procedure, 1898 (Act V of 1898), the Court of Session shall have the jurisdiction to try an 
offence under this Chapter and decide it within a period of ninety days.] 
 
 
 
 
1In this section for the word "simple" the word "rigorous" has been subs. in its application to the Province of West Pakistan by (W. P. Act 32 of 1964), s. 2. 
2Subs. and Ins. by Act IX of 04, ss.7,8. 
3Omitted by Act IV of 1986,s.2.

CHAPTER XXII 
 
OF CRIMINAL INTIMIDATION, INSULT AND ANNOYANCE',
        source_name = 'Pakistan Code — Ministry of Law and Justice (PPC PDF)',
        source_url = 'https://www.pakistancode.gov.pk/pdffiles/administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf'
    WHERE id = 68
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section 502A, version ID 68, affected rows: %',
            affected;
    END IF;
END
$import$;

COMMIT;