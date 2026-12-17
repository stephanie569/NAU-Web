export type MemeCredit = {
  title: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
};

/** Real online memes used as essay covers. Keyed by the public image path. */
export const memeCredits: Record<string, MemeCredit> = {
  "/images/blog/memes/bizness.jpg": {
    "title": "Cat biziness",
    "author": "Cream",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cat_biziness.jpg"
  },
  "/images/blog/memes/fail.jpg": {
    "title": "Failcat",
    "author": "Giggy",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "source": "https://commons.wikimedia.org/wiki/File:Failcat.jpg"
  },
  "/images/blog/memes/focus.jpg": {
    "title": "Cat crying (Lolcat)",
    "author": "Diego Grez",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cat_crying_(Lolcat).jpg"
  },
  "/images/blog/memes/understand.jpg": {
    "title": "I are crying cuz I no understand ze zoke",
    "author": "Diego Grez",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:I_are_crying_cuz_I_no_understand_ze_zoke.jpg"
  },
  "/images/blog/memes/sad.jpg": {
    "title": "SadCat1",
    "author": "Dimitri Torterat (Diti) for original photoT\u00farelio for derivative (using roflbot)",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:SadCat1.jpg"
  },
  "/images/blog/memes/unhappy.jpg": {
    "title": "Lolcatangry",
    "author": "Cro0016",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolcatangry.jpg"
  },
  "/images/blog/memes/halp.jpg": {
    "title": "Lolcat Help!",
    "author": "Mathias-erhart_-_kittens_(by-sa).jpg: Mathias Erhart from Nenzing, Austria derivative work: Moonriddengirl (talk)",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolcat_Help!.jpg"
  },
  "/images/blog/memes/wut.jpg": {
    "title": "Lolwut cat",
    "author": "Slava from Toronto, Ontario",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolwut_cat.jpg"
  },
  "/images/blog/memes/nowwhat.jpg": {
    "title": "Now what kitty",
    "author": "Lonely_at_the_top.jpg: Guyon Mor\u00e9e derivative work: Yuval Y \u00a7 Chat \u00a7",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Now_what_kitty.jpg"
  },
  "/images/blog/memes/topic.jpg": {
    "title": "Stay on topic",
    "author": "Original: James Arup Photography on FlickrDerivative: User:JulieMinkai",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Stay_on_topic.png"
  },
  "/images/blog/memes/shopping.jpg": {
    "title": "Shopping lolcat",
    "author": "stallio",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Shopping_lolcat.jpg"
  },
  "/images/blog/memes/wrong.jpg": {
    "title": "Governance lolcat",
    "author": "derivative work: Sarcasticidealist (talk) Cats_on_man's_lower_body.jpg: Flickr user clevergrrl",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Governance_lolcat.jpg"
  },
  "/images/blog/memes/blog.jpg": {
    "title": "I'm in ur blog makin ur rss (lolcat)",
    "author": "Original: Dougwoods Derivative: Joyce-Rhiannon",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:I%27m_in_ur_blog_makin_ur_rss_(lolcat).jpg"
  },
  "/images/blog/memes/evul.jpg": {
    "title": "Evul cat is evul",
    "author": "Dimitri \u201cDiti\u201d Torterat",
    "license": "CC BY 2.0 fr",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/fr/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Evul_cat_is_evul.jpg"
  },
  "/images/blog/memes/nextlist.jpg": {
    "title": "U R TEH NEXT ON TEH LIST",
    "author": "Niccol\u00f2 Caranti",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:U_R_TEH_NEXT_ON_TEH_LIST.jpg"
  },
  "/images/blog/memes/delay.jpg": {
    "title": "What's Delaying My Dinner",
    "author": "The Anome",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:What%27s_Delaying_My_Dinner.png"
  },
  "/images/blog/memes/gerrit.jpg": {
    "title": "Cat keyboard gerrit",
    "author": "I added the text with gimp. The author of the original photo is slava from Flickr.",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cat_keyboard_gerrit.jpg"
  },
  "/images/blog/memes/cheez.jpg": {
    "title": "I can has cheezburger",
    "author": "Or Hiltch",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:I_can_has_cheezburger.jpg"
  },
  "/images/blog/memes/fu.jpg": {
    "title": "Lolcat F U",
    "author": "CopperCatStudios",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolcat_F_U.jpg"
  },
  "/images/blog/memes/joeen.jpg": {
    "title": "Lolcat May I Join You",
    "author": "Fazen_-_charming_(by).jpg: Stefano Mortellaro from Catania, Italy derivative work: Iliev (talk)",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolcat_May_I_Join_You.jpg"
  },
  "/images/blog/memes/calm.jpg": {
    "title": "Lolcat - calm down",
    "author": "Dimitri Torterat (Diti) for original photouser:Yuval Y for the derivative work",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolcat_-_calm_down.jpg"
  },
  "/images/blog/memes/getyou.jpg": {
    "title": "Lolcat - I'll get you for this",
    "author": "Eva101 (at flickr) and Animum",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lolcat_-_I%27ll_get_you_for_this.png"
  },
  "/images/blog/memes/notbroken.jpg": {
    "title": "Aalolcat notbroken",
    "author": "Original by Doc Tropics Caption by Microchip08",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Aalolcat_notbroken.jpg"
  },
  "/images/blog/memes/monday.jpg": {
    "title": "MONDAY-Meme Dsc5436",
    "author": "PantheraLeo1359531",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:MONDAY-Meme_Dsc5436.png"
  },
  "/images/blog/memes/doge.jpg": {
    "title": "Doge meme",
    "author": "Roberto Vasarri",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Doge_meme.png"
  },
  "/images/blog/memes/house.jpg": {
    "title": "Yet another lolcat",
    "author": "Author of original work was \"karindalziel\" on Flickr",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Yet_another_lolcat.jpg"
  },
  "/images/blog/memes/seeyou.jpg": {
    "title": "I see you",
    "author": "Dread83 aka DoppiaDi",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:I_see_you.jpg"
  },
  "/images/blog/memes/gimme.jpg": {
    "title": "Charlie - gimme zat fing",
    "author": "Yuval Y",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Charlie_-_gimme_zat_fing.jpg"
  },
  "/images/blog/memes/badidea.jpg": {
    "title": "Bad Idea Machine lolcat",
    "author": "derivative work: Mr.Z-man (talk) Cat_washing_mashing.jpg: User:Lachaume",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Bad_Idea_Machine_lolcat.jpg"
  },
  "/images/blog/memes/grammar.jpg": {
    "title": "CC-BY-SA-cat may has - captioned",
    "author": "Of the original photograph: Orion200",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:CC-BY-SA-cat_may_has_-_captioned.jpg"
  },
  "/images/blog/memes/backlog.jpg": {
    "title": "I hope u liek backlox lolcat image macro",
    "author": "File:Computer Using Cat.jpg: EvanLovely from Portland, OR, USA derivative work: Alexis Jazz",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:I_hope_u_liek_backlox_lolcat_image_macro.jpg"
  },
  "/images/blog/memes/grumpy.jpg": {
    "title": "Grumpy Cat (cropped close)",
    "author": "Gage Skidmore from Peoria, AZ, United States of America",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Grumpy_Cat_(cropped_close).jpg"
  }
};
