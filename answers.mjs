Math.PI * 2;
Math.PI / 180;
//#endregion
//#region src/components/signature.ts
var limits = {
	lookX: [-4, 4],
	lookY: [-2, 2],
	tilt: [-15, 15],
	sway: [-3, 3],
	close: [0, 1],
	mouth: [0, 1],
	stretch: [0, 1],
	squash: [0, 1],
	pawL: [0, 10],
	pawR: [0, 10],
	earL: [-25, 25],
	earR: [-25, 25],
	wag: [0, 1]
};
function readMotions(input) {
	if (input === void 0) return [];
	if (!Array.isArray(input) || !input.length) throw Error("动作文件要写成非空数组");
	const names = /* @__PURE__ */ new Set();
	return input.map((item, i) => {
		const name = item?.name;
		if (typeof name !== "string" || !name.trim() || name.trim() !== name || names.has(name)) throw Error(`第 ${i + 1} 个动作需要唯一的名字，首尾不留空格`);
		names.add(name);
		const { duration, weight = 1, tracks } = item;
		if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(weight) || weight < 0) throw Error(`${name} 需要正数 duration（秒）和非负 weight`);
		if (!tracks || typeof tracks !== "object" || !Object.keys(tracks).length) throw Error(`${name} 缺少 tracks`);
		for (const [key, points] of Object.entries(tracks)) {
			if (!Object.prototype.hasOwnProperty.call(limits, key)) throw Error(`${name} 不认识轨道 ${key}`);
			const [min, max] = limits[key];
			if (!Array.isArray(points) || !points.length) throw Error(`${name} 的 ${key} 没有关键帧`);
			let last = 0;
			for (const point of points) {
				if (!Array.isArray(point) || point.length !== 2 || !point.every(Number.isFinite) || point[0] <= last || point[0] >= duration || point[1] < min || point[1] > max) throw Error(`${name} 的 ${key} 要按时间递增写 [秒, 值]，秒在 0 和 ${duration} 之间，值在 ${min} 到 ${max} 之间`);
				last = point[0];
			}
		}
		return {
			id: `custom:${name}`,
			duration,
			weight,
			tracks
		};
	});
}
var part_names_default = {
	说明: "部件名字表。每个名字只在这里登记一次：scripts/check.mjs 和桌宠都读它。左右写成 [左右]，整个名字都要对上才算。桌宠会自己画 parts 里的每一类（whisker 除外），没登记的名字当成装饰原样贴上去。",
	mounts: [
		"头后",
		"贴头",
		"帽沿",
		"头前",
		"头顶",
		"左耳",
		"右耳",
		"衣后",
		"衣身",
		"胸前",
		"尾尖",
		"左手",
		"右手",
		"左腿",
		"右腿"
	],
	grown: [
		"[左右]?[龙鹿羊牛独小]?角[左右]?",
		"[左右]?冠[刺毛羽][左右]?",
		"[左右]?[背头]?[棘刺][左右]?",
		"呆毛",
		"[左右]?[云耳]羽[左右]?"
	],
	parts: {
		"head": [
			"头",
			"脑袋",
			"头部",
			"head"
		],
		"headTop": ["头上层"],
		"headMask": ["头遮罩"],
		"body": ["身体", "身子"],
		"leg": ["[左右]腿", "腿[左右]"],
		"hoof": ["[左右]腿小蹄"],
		"paw": ["[左右]手"],
		"beak": ["鸟嘴"],
		"snakeBody": [
			"[前后]身",
			"[前后]身遮罩",
			"后身深色",
			"腹鳞\\d+",
			"(身体|尾巴)[鳞块]\\d+"
		],
		"snakeBelly": ["腹部"],
		"crest": ["头顶羽毛[12]"],
		"tail": [
			"尾羽[123]",
			"尾巴",
			"尾",
			"蓬尾",
			"尾巴尖",
			"尾巴深色",
			"尾巴浅色条纹",
			"尾巴遮罩"
		],
		"ear": [
			"[左右]耳",
			"[左右]垂耳",
			"[左右]耳折尖",
			"[左右]耳遮罩"
		],
		"innerEar": ["[左右]耳内"],
		"horn": ["[左右]角[内外]?"],
		"brow": ["[左右]眉毛?", "[左右]眉点"],
		"blush": ["[左右]颊面部阴影", "[左右]腮红"],
		"noseBlush": ["鼻下面部阴影", "鼻子腮红"],
		"eyeBase": ["[左右]眼底"],
		"eye": ["[左右]眼(?!底|罩|圈|镜).+"],
		"cheekFur": ["[左右]腮边毛[上中下]"],
		"whisker": ["[左右]胡须[上中下]"],
		"muzzle": [
			"嘴努子2?",
			"嘴努子颜色",
			"[左右]嘴努子",
			"[左右]?努子",
			"猪鼻"
		],
		"mouthLine": ["嘴线", "嘴边弧线"],
		"philtrum": ["人中线?"],
		"nose": ["鼻子", "[左右]?鼻孔"],
		"tongue": ["舌头"]
	},
	species: {
		"小猫1": "cat",
		"小猫2": "cat",
		"小猫招手": "cat",
		"小狐狸1": "fox",
		"小狐狸2": "fox",
		"小狼": "wolf",
		"小龙": "dragon",
		"小狗1": "dog",
		"小狗2": "dog2",
		"小狗3": "dog3",
		"小狗4": "dog4",
		"松鼠1": "squirrel",
		"小鼠": "mouse",
		"小耳朵模板": "smallear",
		"小熊": "bear",
		"小狮子": "lion",
		"刺猬": "hedgehog",
		"小兔": "rabbit",
		"半垂耳小兔": "halfLop",
		"垂耳小兔": "lop",
		"小鹿": "deer",
		"小羊": "sheep",
		"小牛": "cow",
		"小猪": "pig",
		"小鸟": "bird",
		"麻雀": "bird",
		"大山雀": "bird",
		"北长尾山雀": "bird",
		"戴菊": "bird",
		"海豹": "seal",
		"斑海豹": "seal",
		"蛇蛇": "snake",
		"蛇蛇鱼鳞": "snake",
		"蛇蛇鳞片块": "snake"
	}
};
//#endregion
//#region src/studio/partNames.ts
var roles = Object.entries(part_names_default.parts).map(([role, names]) => [role, new RegExp(`^(?:${names.join("|")})$`, "i")]);
var seen = /* @__PURE__ */ new Map();
/** What a drawn part is, or undefined for clothes, hats and markings. */
function partRole(name) {
	if (!name) return;
	if (!seen.has(name)) seen.set(name, roles.find(([, re]) => re.test(name))?.[0]);
	return seen.get(name);
}
/** Groups are named 「挂点·物件名」. */
var mounts = new RegExp(`^(${part_names_default.mounts.join("|")})·`);
var mountNames = part_names_default.mounts;
var mountOf = (group) => group?.match(mounts)?.[1];
new RegExp(`^头顶·(?:${part_names_default.grown.join("|")})$`);
var speciesOf = (template) => part_names_default.species[template ?? ""];
/** Longest first, so 「半垂耳小兔」 is tried before 「小兔」. */
var templateNames = Object.keys(part_names_default.species).sort((a, b) => b.length - a.length);
//#endregion
//#region src/studio/original/reptile.mjs
var { columns, rows, origin, step, offsetZ, depth } = {
	"format": "xing-shuang.face-mesh.v1",
	"columns": 41,
	"rows": 37,
	"origin": [10, 0],
	"step": 2,
	"depth": 1,
	"offsetZ": [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		8286318075161178e-20,
		.0036828198100484766,
		.014051633630900302,
		.025634480741632354,
		.03167924411397037,
		.03299288074788291,
		.03299288074788291,
		.03299288074788291,
		.03167924411397037,
		.025634480741632354,
		.014051633630900302,
		.0036828198100484766,
		8286318075161178e-20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.001043639900430533,
		.013981797440985995,
		.05823594971532652,
		.1484508649844973,
		.23456597519249706,
		.27794072020918664,
		.28655113900040374,
		.28655113900040374,
		.28655113900040374,
		.27794072020918664,
		.23456597519249706,
		.1484508649844973,
		.05823594971532652,
		.013981797440985995,
		.001043639900430533,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		6152083435715115e-20,
		.011970428468362044,
		.08502675928874263,
		.2980705311049846,
		.5870083778160984,
		.8520639615412156,
		1.0010443166313558,
		1.0320817941548945,
		1.0320817941548945,
		1.0320817941548945,
		1.0010443166313556,
		.8520639615412156,
		.5870083778160982,
		.2980705311049846,
		.08502675928874263,
		.011970428468362044,
		6152083435715115e-20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		17173188845567476e-21,
		.0008670196850759256,
		.005088305422666521,
		.04976464139709089,
		.2707422473938843,
		.716098916982589,
		1.2677840409407797,
		1.813348437243191,
		2.167441765772197,
		2.2504754765471784,
		2.2558841278343476,
		2.2504754765471784,
		2.167441765772197,
		1.813348437243191,
		1.26778404094078,
		.7160989169825891,
		.2707422473938843,
		.04976464139709089,
		.00508830542266652,
		.0008670196850759256,
		17173188845567476e-21,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		39499451227567805e-21,
		.00225851334156602,
		.0139793051493957,
		.05380968191739605,
		.20033736366391441,
		.6377347256993465,
		1.3731187101936895,
		2.250044608196343,
		3.1250631661517576,
		3.7178517012104892,
		3.8912148199172303,
		3.9025923946268395,
		3.8912148199172303,
		3.7178517012104892,
		3.1250631661517576,
		2.2500446081963434,
		1.3731187101936895,
		.6377347256993465,
		.20033736366391441,
		.053809681917396046,
		.013979305149395702,
		.00225851334156602,
		39499451227567805e-21,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.0011771052490349018,
		.015165922988087926,
		.07951921259931993,
		.24600034213123706,
		.6507056829485847,
		1.4957834253354818,
		2.6055516026227745,
		3.822039150605435,
		5.007942975134567,
		5.81278285358641,
		5.996549214936172,
		6.003078410493881,
		5.996549214936172,
		5.81278285358641,
		5.007942975134567,
		3.822039150605435,
		2.6055516026227745,
		1.4957834253354818,
		.6507056829485847,
		.24600034213123706,
		.07951921259931995,
		.015165922988087926,
		.0011771052490349018,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.004798035473073683,
		.04985555350528903,
		.22187322888403926,
		.630454939824746,
		1.4434722049430797,
		2.708635467741971,
		4.12762265408899,
		5.566096922461277,
		6.954373565630782,
		7.8920209831708625,
		8.09352517320447,
		8.09408544533974,
		8.09352517320447,
		7.8920209831708625,
		6.954373565630782,
		5.566096922461277,
		4.127622654088991,
		2.7086354677419715,
		1.4434722049430797,
		.6304549398247459,
		.22187322888403926,
		.04985555350528903,
		.004798035473073683,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.008975133260030665,
		.09042238211715256,
		.39032993773841507,
		1.0753285381328477,
		2.2956452541250565,
		3.8485181816714067,
		5.3537730783520345,
		6.722765205422366,
		8.053963329439815,
		9.03683799806641,
		9.252186851459179,
		9.252186851459179,
		9.252186851459179,
		9.03683799806641,
		8.053963329439815,
		6.722765205422366,
		5.3537730783520345,
		3.8485181816714076,
		2.2956452541250565,
		1.0753285381328477,
		.39032993773841507,
		.09042238211715256,
		.008975133260030665,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.00924879919029581,
		.10439858845657138,
		.48879356960516995,
		1.3861513922155333,
		2.808034021377673,
		4.420818623417137,
		5.8232746695292565,
		6.965358653896249,
		8.123893599992678,
		9.070268143247393,
		9.301339119970013,
		9.308948182018902,
		9.301339119970013,
		9.070268143247393,
		8.123893599992678,
		6.965358653896249,
		5.823274669529256,
		4.420818623417137,
		2.808034021377673,
		1.3861513922155333,
		.48879356960516995,
		.10439858845657138,
		.00924879919029581,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.005143519475760386,
		.08009282498814047,
		.45987962509057523,
		1.3647867599787407,
		2.699203878993249,
		4.190315544756793,
		5.420803064468214,
		6.376175841039648,
		7.479392398915973,
		8.442319340723541,
		8.757580802918282,
		8.788414144080921,
		8.757580802918282,
		8.442319340723541,
		7.479392398915973,
		6.376175841039648,
		5.420803064468214,
		4.190315544756793,
		2.699203878993249,
		1.3647867599787407,
		.45987962509057523,
		.08009282498814047,
		.005143519475760386,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.0012371323910040275,
		.042794184225735714,
		.3144705540452261,
		1.034946419100334,
		2.0939939180376217,
		3.2758207761635196,
		4.28477970440121,
		5.195678378236699,
		6.312723353424877,
		7.301527581285661,
		7.70919738917076,
		7.764558660300552,
		7.70919738917076,
		7.301527581285661,
		6.312723353424875,
		5.195678378236699,
		4.28477970440121,
		3.2758207761635196,
		2.093993918037622,
		1.0349464191003337,
		.3144705540452261,
		.042794184225735714,
		.0012371323910040275,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2770852077513402e-20,
		.016680269790861995,
		.15405700449016108,
		.5983463142416703,
		1.3282555209404212,
		2.1683209615719563,
		2.9275891318991967,
		3.75933293140855,
		4.857368391342578,
		5.852617845902399,
		6.267116520502258,
		6.3260285913632615,
		6.267116520502258,
		5.852617845902399,
		4.857368391342579,
		3.75933293140855,
		2.9275891318991967,
		2.1683209615719563,
		1.3282555209404212,
		.5983463142416701,
		.15405700449016108,
		.016680269790861995,
		2770852077513402e-20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.003887699238401011,
		.05053669954203517,
		.25076943840727806,
		.6695245378089181,
		1.2348581778835428,
		1.8161760071706528,
		2.5048080265348074,
		3.467228802300065,
		4.311257476854148,
		4.631567096707165,
		4.673722278171782,
		4.631567096707165,
		4.311257476854148,
		3.467228802300065,
		2.5048080265348074,
		1.8161760071706528,
		1.2348581778835426,
		.6695245378089181,
		.25076943840727806,
		.05053669954203517,
		.003887699238401011,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.00032242711268416947,
		.00949116058356738,
		.05906971112466536,
		.2137909186083145,
		.5103182840225535,
		.8855413200137421,
		1.3447494137393894,
		2.0008571149824834,
		2.595086555771549,
		2.7993969088771253,
		2.824168506571496,
		2.7993969088771253,
		2.595086555771549,
		2.0008571149824834,
		1.3447494137393894,
		.8855413200137421,
		.5103182840225535,
		.2137909186083145,
		.059069711124665365,
		.00949116058356738,
		.00032242711268416947,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.0003656766418039137,
		.007302927452019451,
		.04187074469191275,
		.12841744336314662,
		.2848094766990571,
		.5010393798418935,
		.766897437129402,
		1.025272571690588,
		1.1356214372997413,
		1.149277628723308,
		1.1356214372997415,
		1.025272571690588,
		.766897437129402,
		.5010393798418935,
		.2848094766990571,
		.12841744336314664,
		.04187074469191275,
		.007302927452019451,
		.0003656766418039137,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		.0011692728798960868,
		.009379052675402611,
		.0254951976126474,
		.04564911094056036,
		.06322551444529897,
		.07679957072368945,
		.07679957072368945,
		.07679957072368945,
		.07679957072368945,
		.07679957072368945,
		.06322551444529897,
		.04564911094056035,
		.02549519761264741,
		.009379052675402611,
		.0011692728798960868,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0
	]
};
offsetZ.map((z, i) => {
	const x = origin[0] + i % columns * step, y = origin[1] + Math.floor(i / columns) * step;
	return z + depth * Math.exp(-(((x - 50) / 15) ** 2) - ((y - 57) / 10) ** 2);
});
function isDragon(doc) {
	if (doc.rig?.species) return doc.rig.species === "dragon";
	if (doc.rig?.body && doc.rig.body !== "quadruped") return false;
	if (doc.from) return doc.from === "小龙";
	return doc.species === "龙" || doc.species === "小龙" || doc.title === "小龙";
}
var lop_soft_v1_default = {
	format: "lop-ear/v1",
	name: "垂耳兔 · 轻软垂耳",
	settings: {
		"openRig": true,
		"nodes": 4,
		"spacing": 10,
		"lockLength": true,
		"jointWeights": [2.3, 2.7],
		"positions": [
			0,
			.6070251588617992,
			.8263209623954073,
			1
		],
		"endMass": 6.5,
		"damping": .936,
		"gravity": 2725
	},
	binding: {
		"rootY": 34,
		"span": 30,
		"cap": 8,
		"center": 33,
		"offset": 22.44,
		"artBounds": [
			46.253,
			10.953,
			69.518,
			77.494
		]
	}
};
//#endregion
//#region src/pets/presets.ts
var DEFAULT_BROW = {
	shape: "dot",
	scale: 1,
	angle: 0,
	gap: 0
};
var DEFAULT_SQUIRREL_TAIL = {
	roll: 1,
	start: .36,
	length: 58,
	fluff: 1,
	inner: 1,
	round: .85
};
lop_soft_v1_default.settings;
var EAR_OX = {
	l: 35.501,
	r: .281
};
/** Map a point from ruoruo-chibi-studio's canonical W=100 space into our pet's ear-local space (W=66, oy=5). */
var map100ToEar = (pts, offsetX) => pts.map((p) => {
	const x = +(p[0] * .66 - offsetX).toFixed(3);
	const y = +(5 + p[1] * .66).toFixed(3);
	return p.length === 3 ? [
		x,
		y,
		+(p[2] * .66).toFixed(2)
	] : [x, y];
});
/** Mirror a W=100 ear horizontally across x=50 while preserving exact vertex index order [0..n-1]! */
var mirror100 = (pts) => pts.map((p) => p.length === 3 ? [
	+(100 - p[0]).toFixed(3),
	p[1],
	p[2]
] : [+(100 - p[0]).toFixed(3), p[1]]);
/**
* Automatic Buried Root Skirt (耳根深埋裙边) for 5-vertex pointed ears [tip, outerBulge, outerRoot, innerRoot, innerBulge]:
* Extends both incoming root rays 11 units deep inside the head silhouette so 2.5D head turns & ear pulls
* can NEVER expose a sharp ear-root corner — upgrading any `.chibi.json` ear to the exact 7-vertex topology of 小猫1!
*/
var buryPointed5to7 = (pts5) => {
	const [v0, v1, v2, v3, v4] = pts5;
	const extend = (from, to, dist) => {
		const dx = to[0] - from[0];
		const dy = to[1] - from[1];
		const len = Math.hypot(dx, dy) || 1;
		return [
			+(to[0] + dx / len * dist).toFixed(2),
			+(to[1] + dy / len * dist).toFixed(2),
			0
		];
	};
	return [
		v0,
		v1,
		v2,
		[
			+Math.min(82, v2[0] - 11).toFixed(2),
			+Math.min(48, v2[1] + 5).toFixed(2),
			0
		],
		extend(v4, v3, 10),
		v3,
		v4
	];
};
var FOX_L_OUT_7 = buryPointed5to7([
	[
		79.05,
		-17.03,
		45.45
	],
	[
		96.47,
		1.15,
		181
	],
	[
		93.78,
		28.81,
		0
	],
	[
		52.53,
		4.18,
		0
	],
	[
		61.64,
		-13.24,
		131
	]
]);
var FOX_L_IN_7 = buryPointed5to7([
	[
		78.31,
		-12.12,
		31.82
	],
	[
		89.69,
		3.79,
		181
	],
	[
		88.16,
		27.27,
		0
	],
	[
		58.61,
		9.22,
		0
	],
	[
		71.5,
		-6.82,
		131
	]
]);
var WOLF_L_OUT_7 = buryPointed5to7([
	[
		75.72,
		-23.93,
		27.87
	],
	[
		89.28,
		-4.06,
		181
	],
	[
		94.02,
		33.54,
		0
	],
	[
		50.75,
		20.6,
		0
	],
	[
		53.22,
		-9.47,
		131
	]
]);
var WOLF_L_IN_7 = buryPointed5to7([
	[
		76.85,
		-16.65,
		27.87
	],
	[
		83.64,
		.9,
		181
	],
	[
		86.93,
		18.76,
		0
	],
	[
		61.79,
		12.75,
		0
	],
	[
		62.05,
		-.95,
		131
	]
]);
var SQUIRREL_L_OUT_7 = buryPointed5to7([
	[
		72.72,
		-16.36,
		48.39
	],
	[
		85.62,
		-1.7,
		181
	],
	[
		92.88,
		26.73,
		0
	],
	[
		60.62,
		1.05,
		0
	],
	[
		66.27,
		-7.19,
		131
	]
]);
var SQUIRREL_L_IN_7 = buryPointed5to7([
	[
		73.53,
		-11.78,
		48.39
	],
	[
		81.18,
		1.92,
		181
	],
	[
		88.74,
		23.82,
		0
	],
	[
		66.36,
		3.79,
		0
	],
	[
		70.89,
		-3.62,
		131
	]
]);
var DOG_L_OUT = [
	[
		70.49,
		4.92,
		1.64
	],
	[
		82.79,
		6.56,
		200
	],
	[
		97.54,
		14.75,
		200
	],
	[
		107.38,
		18.85,
		145
	],
	[
		108.2,
		42.62,
		200
	],
	[
		101.64,
		54.1,
		200
	],
	[
		86.89,
		56.56,
		81.97
	],
	[
		83.61,
		31.97,
		159
	],
	[
		72.95,
		7.38,
		34.43
	]
];
var DOG2_L_OUT = [
	[
		67.21,
		3.28,
		1.64
	],
	[
		72.95,
		-3.28,
		200
	],
	[
		104.1,
		13.11,
		145
	],
	[
		112.3,
		36.89,
		200
	],
	[
		80.33,
		49.18,
		81.97
	],
	[
		79.51,
		19.67,
		159
	],
	[
		69.67,
		5.23,
		34.43
	]
];
var DOG3_L_OUT_7 = buryPointed5to7([
	[
		65.89,
		-32.02,
		27.87
	],
	[
		88,
		-5.79,
		181
	],
	[
		89.5,
		34.5,
		0
	],
	[
		50.56,
		16.43,
		0
	],
	[
		56.05,
		-5.79,
		131
	]
]);
var DOG3_L_IN_7 = buryPointed5to7([
	[
		69.6,
		-22.37,
		8.2
	],
	[
		83.76,
		-2.86,
		181
	],
	[
		89.53,
		31.35,
		0
	],
	[
		63.14,
		10.84,
		0
	],
	[
		65.2,
		-4.46,
		131
	]
]);
var DOG4_L_OUT = [
	[
		64.03,
		3.61,
		1.64
	],
	[
		69.25,
		-1.55,
		200
	],
	[
		95.64,
		8.36,
		145
	],
	[
		101.39,
		20.09,
		200
	],
	[
		110.66,
		28.67,
		103.28
	],
	[
		105.48,
		45.12,
		103.28
	],
	[
		106.78,
		60.05,
		103.28
	],
	[
		89.03,
		62.54,
		13.11
	],
	[
		89.57,
		57.79,
		21.31
	],
	[
		82.95,
		47.09,
		103.28
	],
	[
		84.38,
		30.97,
		103.28
	],
	[
		74.06,
		10.25,
		159
	],
	[
		64.96,
		3.53,
		34.43
	]
];
var MOUSE_L_OUT = [
	[43.85, -1.4],
	[101.86, -27.43],
	[128.01, 30.86],
	[70, 56.89]
];
var MOUSE_L_IN = [
	[67.5, 6.61],
	[105.33, -13.25],
	[119.5, 24.58],
	[87.36, 49.16]
];
var SMALLEAR_L_OUT = [
	[69.33, 0],
	[87.44, -8.12],
	[95.6, 10.07],
	[77.5, 18.19]
];
var SMALLEAR_L_IN = [
	[76.4, 3.94],
	[83.25, -.76],
	[87.96, 9.74],
	[77.51, 14.43]
];
var makePointedPair = (lOut, lIn) => ({
	l: {
		outer: {
			pts: map100ToEar(lOut, EAR_OX.l),
			r: 0,
			smooth: 0
		},
		inner: {
			pts: map100ToEar(lIn, EAR_OX.l),
			r: 0,
			smooth: 0
		},
		pivot: [14, 18]
	},
	r: {
		outer: {
			pts: map100ToEar(mirror100(lOut), EAR_OX.r),
			r: 0,
			smooth: 0
		},
		inner: {
			pts: map100ToEar(mirror100(lIn), EAR_OX.r),
			r: 0,
			smooth: 0
		},
		pivot: [17, 18]
	}
});
var rabbitOuter = [
	[
		47.89,
		25.72,
		34.43
	],
	[
		51.64,
		-19.67,
		1e3
	],
	[
		42.21,
		-39.34,
		159
	],
	[
		27.46,
		-53.28,
		200
	],
	[
		16.39,
		-17.21,
		1e3
	],
	[
		22.67,
		25.72,
		145
	]
];
var rabbitInner = [
	[
		40.82,
		19.16,
		34.43
	],
	[
		44.26,
		-13.93,
		1e3
	],
	[
		36.89,
		-28.69,
		159
	],
	[
		27.46,
		-29.51,
		200
	],
	[
		23.77,
		-9.84,
		1e3
	],
	[
		30.23,
		19.16,
		145
	]
];
var sideOuter = [
	[
		5.44,
		.98,
		200
	],
	[
		17.06,
		11.53,
		200
	],
	[
		22.62,
		22.56,
		200
	],
	[
		32.97,
		30.49,
		63
	],
	[
		25.95,
		36.15,
		200
	],
	[
		14.51,
		34.9,
		200
	],
	[
		0,
		0,
		200
	]
];
var sideInner = [
	[
		8.63,
		0,
		200
	],
	[
		15.88,
		.24,
		8
	],
	[
		10.33,
		4.28,
		200
	],
	[
		0,
		1.87,
		39
	]
];
function sideEar(s) {
	const sign = s === "l" ? 1 : -1;
	const px = 33 + sign * 16 - EAR_OX[s];
	const layer = (pts, dx = 0, dy = 0) => ({
		pts: pts.map(([x, y, r]) => [
			px + sign * (x + dx - 14),
			23 + y + dy - 21,
			r ?? 0
		]),
		r: 0,
		smooth: .6
	});
	return {
		pivot: [px, 23],
		outer: layer(sideOuter),
		inner: layer(sideInner, 14.183, 30.994)
	};
}
var sideEars = {
	l: sideEar("l"),
	r: sideEar("r")
};
var SPECIES_PRESETS = [
	{
		id: "cat",
		label: "小猫",
		emoji: "🐱",
		defaultTail: "cat",
		defaultFace: {
			eyeId: "default",
			mouthId: "default",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "cat",
			muzzleScale: 1,
			brow: {
				shape: "dot",
				scale: 1,
				angle: 0,
				gap: 0
			}
		}
	},
	{
		id: "fox",
		label: "小狐狸",
		emoji: "🦊",
		defaultTail: "plume",
		defaultFace: {
			eyeId: "eye5",
			mouthId: "mouth5",
			tuftId: "none",
			faceMarking: "fox"
		},
		defaultProportions: {
			headShape: "cat",
			muzzleScale: 1,
			brow: {
				shape: "bigdot",
				scale: .92,
				angle: 0,
				gap: -.6
			}
		},
		pointed7: true,
		ears: makePointedPair(FOX_L_OUT_7, FOX_L_IN_7)
	},
	{
		id: "wolf",
		label: "小狼",
		emoji: "🐺",
		defaultTail: "plume",
		defaultFace: {
			eyeId: "eye21",
			mouthId: "mouth9",
			tuftId: "tuft4",
			faceMarking: "none",
			darkMuzzle: true
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1.24,
			brow: {
				shape: "bigdot",
				scale: .96,
				angle: -8,
				gap: -.5
			},
			eye: {
				scale: 1.16,
				gap: .4,
				offsetY: -.3
			}
		},
		pointed7: true,
		ears: makePointedPair(WOLF_L_OUT_7, WOLF_L_IN_7)
	},
	{
		id: "dog",
		label: "垂耳狗",
		emoji: "🐶",
		defaultTail: "dog",
		defaultFace: {
			eyeId: "eye3",
			mouthId: "mouth2",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1.05,
			brow: {
				shape: "oval",
				scale: 1.05,
				angle: 8,
				gap: -.4
			}
		},
		earsInFront: true,
		ears: {
			l: {
				outer: {
					pts: map100ToEar(DOG_L_OUT, EAR_OX.l),
					r: 0,
					smooth: .6
				},
				pivot: [15, 11]
			},
			r: {
				outer: {
					pts: map100ToEar(mirror100(DOG_L_OUT), EAR_OX.r),
					r: 0,
					smooth: .6
				},
				pivot: [16, 11]
			}
		}
	},
	{
		id: "dog2",
		label: "折耳狗",
		emoji: "🐾",
		defaultTail: "dog",
		defaultFace: {
			eyeId: "eye4",
			mouthId: "mouth8",
			tuftId: "tuft1",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1.08,
			brow: {
				shape: "bigdot",
				scale: 1.24,
				angle: 10,
				gap: -.2
			}
		},
		earsInFront: true,
		ears: {
			l: {
				outer: {
					pts: map100ToEar(DOG2_L_OUT, EAR_OX.l),
					r: 0,
					smooth: .6
				},
				pivot: [15, 10]
			},
			r: {
				outer: {
					pts: map100ToEar(mirror100(DOG2_L_OUT), EAR_OX.r),
					r: 0,
					smooth: .6
				},
				pivot: [16, 10]
			}
		}
	},
	{
		id: "dog3",
		label: "杜宾犬",
		emoji: "🐕",
		defaultTail: "stick",
		defaultFace: {
			eyeId: "eye7",
			mouthId: "mouth17",
			tuftId: "none",
			faceMarking: "dog3",
			darkMuzzle: true
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1.42,
			brow: {
				shape: "bigdot",
				scale: 1.18,
				angle: 14,
				gap: -.5
			},
			eye: {
				scale: 1.18,
				gap: .5,
				offsetY: -.3
			}
		},
		pointed7: true,
		ears: makePointedPair(DOG3_L_OUT_7, DOG3_L_IN_7)
	},
	{
		id: "dog4",
		label: "长耳狗",
		emoji: "🐩",
		defaultTail: "stick",
		defaultFace: {
			eyeId: "eye15",
			mouthId: "mouth2",
			tuftId: "none",
			faceMarking: "dog"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1.08,
			brow: {
				shape: "bigdot",
				scale: 1.24,
				angle: 10,
				gap: -.2
			}
		},
		earsInFront: true,
		ears: {
			l: {
				outer: {
					pts: map100ToEar(DOG4_L_OUT, EAR_OX.l),
					r: 0,
					smooth: .6
				},
				pivot: [14, 10]
			},
			r: {
				outer: {
					pts: map100ToEar(mirror100(DOG4_L_OUT), EAR_OX.r),
					r: 0,
					smooth: .6
				},
				pivot: [17, 10]
			}
		}
	},
	{
		id: "squirrel",
		label: "小松鼠",
		emoji: "🐿️",
		defaultTail: "squirrel",
		defaultFace: {
			eyeId: "eye12",
			mouthId: "mouth17",
			tuftId: "none",
			faceMarking: "squirrel"
		},
		defaultProportions: {
			headShape: "cat",
			muzzleScale: 1.08,
			brow: {
				shape: "oval",
				scale: 1.05,
				angle: 6,
				gap: .2
			},
			eye: {
				scale: 1.08,
				gap: 0,
				offsetY: 0
			}
		},
		pointed7: true,
		ears: makePointedPair(SQUIRREL_L_OUT_7, SQUIRREL_L_IN_7)
	},
	{
		id: "mouse",
		label: "小鼠",
		emoji: "🐭",
		defaultTail: "stick",
		defaultFace: {
			eyeId: "eye16",
			mouthId: "mouth3",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "ball",
			muzzleScale: 1,
			brow: {
				shape: "dot",
				scale: 1,
				angle: 0,
				gap: -.6
			},
			eye: {
				scale: 1.08,
				gap: 0,
				offsetY: 0
			}
		},
		ears: {
			l: {
				outer: {
					pts: map100ToEar(MOUSE_L_OUT, EAR_OX.l),
					r: 132,
					smooth: 0
				},
				inner: {
					pts: map100ToEar(MOUSE_L_IN, EAR_OX.l),
					r: 132,
					smooth: 0
				},
				pivot: [14, 20]
			},
			r: {
				outer: {
					pts: map100ToEar(mirror100(MOUSE_L_OUT), EAR_OX.r),
					r: 132,
					smooth: 0
				},
				inner: {
					pts: map100ToEar(mirror100(MOUSE_L_IN), EAR_OX.r),
					r: 132,
					smooth: 0
				},
				pivot: [17, 20]
			}
		}
	},
	{
		id: "bear",
		label: "小熊",
		emoji: "🐻",
		defaultTail: "pom",
		defaultFace: {
			eyeId: "eye17",
			mouthId: "mouth20",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "round",
			muzzleScale: 1,
			brow: {
				shape: "oval",
				scale: 1,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1.23,
				gap: 1.8,
				offsetY: 1.4
			}
		},
		ears: {
			l: {
				pivot: [16, 17],
				outer: {
					pts: map100ToEar([
						[58.7, 3.53],
						[92.71, -11.73],
						[108.05, 22.45],
						[74.03, 37.71]
					], EAR_OX.l),
					r: 132,
					smooth: 0
				},
				inner: {
					pts: map100ToEar([
						[67.35, 9.23],
						[87.46, 1.04],
						[96.31, 20.77],
						[76.68, 29.58]
					], EAR_OX.l),
					r: 132,
					smooth: 0
				}
			},
			r: {
				pivot: [15, 17],
				outer: {
					pts: map100ToEar([
						[25.97, 37.71],
						[-8.05, 22.45],
						[7.29, -11.73],
						[41.3, 3.53]
					], EAR_OX.r),
					r: 132,
					smooth: 0
				},
				inner: {
					pts: map100ToEar([
						[23.32, 29.58],
						[3.68, 20.77],
						[12.54, 1.04],
						[32.65, 9.23]
					], EAR_OX.r),
					r: 132,
					smooth: 0
				}
			}
		}
	},
	{
		id: "rabbit",
		label: "小兔",
		emoji: "🐰",
		defaultTail: "pom",
		defaultFace: {
			eyeId: "eye4",
			mouthId: "mouth4",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1,
			brow: {
				shape: "dot",
				scale: .76,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1,
				gap: .5,
				offsetY: 0
			}
		},
		ears: {
			l: {
				pivot: [8, 13],
				outer: {
					pts: map100ToEar([
						[
							77.87,
							24.08,
							145
						],
						[
							82.79,
							-5.16,
							1e3
						],
						[
							77.87,
							-34.43,
							200
						],
						[
							54.92,
							-34.43,
							159
						],
						[
							50.82,
							-5.16,
							1e3
						],
						[
							53.28,
							24.08,
							34.43
						]
					], EAR_OX.l),
					r: 0,
					smooth: .6
				},
				inner: {
					pts: map100ToEar([
						[
							70.18,
							18.03,
							145
						],
						[
							72.95,
							-3.28,
							1e3
						],
						[
							70.18,
							-21.31,
							200
						],
						[
							60.51,
							-19.67,
							159
						],
						[
							58.2,
							-3.28,
							1e3
						],
						[
							59.59,
							18.03,
							34.43
						]
					], EAR_OX.l),
					r: 0,
					smooth: .6
				}
			},
			r: {
				pivot: [22, 13],
				outer: {
					pts: map100ToEar([
						[
							46.72,
							24.08,
							34.43
						],
						[
							49.18,
							-5.16,
							1e3
						],
						[
							45.08,
							-34.43,
							159
						],
						[
							22.13,
							-34.43,
							200
						],
						[
							17.21,
							-5.16,
							1e3
						],
						[
							22.13,
							24.08,
							145
						]
					], EAR_OX.r),
					r: 0,
					smooth: .6
				},
				inner: {
					pts: map100ToEar([
						[
							40.41,
							18.03,
							34.43
						],
						[
							41.8,
							-3.28,
							1e3
						],
						[
							39.49,
							-19.67,
							159
						],
						[
							29.82,
							-21.31,
							200
						],
						[
							27.05,
							-3.28,
							1e3
						],
						[
							29.82,
							18.03,
							145
						]
					], EAR_OX.r),
					r: 0,
					smooth: .6
				}
			}
		}
	},
	{
		id: "halfLop",
		label: "半垂耳小兔",
		emoji: "🐰",
		defaultTail: "pom",
		defaultFace: {
			eyeId: "eye4",
			mouthId: "mouth4",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1,
			brow: {
				shape: "dot",
				scale: .76,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1,
				gap: .5,
				offsetY: 0
			}
		},
		ears: {
			l: {
				pivot: [8, 13],
				outer: {
					pts: map100ToEar(mirror100(rabbitOuter), EAR_OX.l),
					r: 0,
					smooth: .6
				},
				inner: {
					pts: map100ToEar(mirror100(rabbitInner), EAR_OX.l),
					r: 0,
					smooth: .6
				},
				fold: true
			},
			r: {
				pivot: [22, 13],
				outer: {
					pts: map100ToEar(rabbitOuter, EAR_OX.r),
					r: 0,
					smooth: .6
				},
				inner: {
					pts: map100ToEar(rabbitInner, EAR_OX.r),
					r: 0,
					smooth: .6
				}
			}
		}
	},
	{
		id: "lop",
		label: "垂耳小兔",
		emoji: "🐰",
		defaultTail: "pom",
		defaultFace: {
			eyeId: "eye3",
			mouthId: "mouth3",
			tuftId: "tuft1",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1,
			brow: {
				shape: "dot",
				scale: .76,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1,
				gap: .5,
				offsetY: 0
			}
		},
		crown: map100ToEar([
			[
				37.7,
				-2.46,
				200
			],
			[53.28, -8.2],
			[47.54, 6.56]
		], 0),
		ears: {
			l: {
				pivot: [17, 18],
				outer: {
					pts: map100ToEar([
						[
							70.08,
							9.02,
							1.64
						],
						[
							79.1,
							13.11,
							200
						],
						[
							85.66,
							18.34,
							200
						],
						[
							94.67,
							26.54,
							145
						],
						[
							93.85,
							58.2,
							1e3
						],
						[
							96.31,
							85.25,
							500
						],
						[
							105.33,
							103.28,
							200
						],
						[
							91.39,
							104.1,
							81.97
						],
						[
							71.72,
							109.84,
							159
						],
						[
							72.54,
							77.36,
							200
						],
						[
							75,
							15.07,
							34.43
						]
					], EAR_OX.l),
					r: 0,
					smooth: .6
				}
			},
			r: {
				pivot: [13, 18],
				outer: {
					pts: map100ToEar([
						[
							25,
							15.07,
							34.43
						],
						[
							27.46,
							77.36,
							200
						],
						[
							28.28,
							109.84,
							159
						],
						[
							8.61,
							104.1,
							81.97
						],
						[
							-5.33,
							103.28,
							200
						],
						[
							3.69,
							85.25,
							500
						],
						[
							6.15,
							58.2,
							1e3
						],
						[
							5.33,
							26.54,
							145
						],
						[
							14.34,
							18.34,
							200
						],
						[
							20.9,
							13.11,
							200
						],
						[
							29.92,
							9.02,
							1.64
						]
					], EAR_OX.r),
					r: 0,
					smooth: .6
				}
			}
		}
	},
	{
		id: "deer",
		label: "小鹿",
		emoji: "🦌",
		defaultTail: "deerTuft",
		defaultFace: {
			eyeId: "eye3",
			mouthId: "mouth2",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "deer",
			muzzleScale: .82,
			brow: {
				shape: "dot",
				scale: .9,
				angle: 0,
				gap: 0
			}
		},
		ears: sideEars,
		horn: "deer"
	},
	{
		id: "sheep",
		label: "小羊",
		emoji: "🐑",
		defaultTail: "woolTuft",
		defaultFace: {
			eyeId: "eye3",
			mouthId: "mouth4",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "sheep",
			muzzleScale: .82,
			brow: {
				shape: "dot",
				scale: .82,
				angle: 0,
				gap: 0
			}
		},
		ears: sideEars,
		horn: "sheep"
	},
	{
		id: "pig",
		label: "小猪",
		emoji: "🐷",
		defaultTail: "curl",
		defaultFace: {
			eyeId: "eye3",
			mouthId: "mouth22",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "dog",
			muzzleScale: 1.4,
			brow: {
				shape: "dot",
				scale: 1.16,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1.18,
				gap: 1,
				offsetY: -1
			}
		},
		earsInFront: true
	},
	{
		id: "cow",
		label: "小牛",
		emoji: "🐮",
		defaultTail: "tassel",
		defaultFace: {
			eyeId: "eye3",
			mouthId: "mouth22",
			tuftId: "none",
			faceMarking: "milk"
		},
		defaultProportions: {
			headShape: "cow",
			muzzleScale: 1.08,
			brow: {
				shape: "dot",
				scale: .85,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1,
				gap: .5,
				offsetY: -1
			}
		},
		ears: {
			l: {
				pivot: [15.499, 20],
				outer: {
					pts: [
						[
							12.9797,
							9.2297,
							200
						],
						[
							21.4734,
							14.0876,
							200
						],
						[
							34.4755,
							18.7306,
							200
						],
						[
							36.477,
							29.2292,
							145
						],
						[
							30.4946,
							34.3118,
							200
						],
						[
							21.4758,
							30.7305,
							200
						],
						[
							6.535,
							11.171,
							200
						]
					],
					r: 0,
					smooth: .6
				},
				inner: {
					pts: [
						[
							20.4781,
							32.2335,
							200
						],
						[19.9731, 20.2325],
						[
							31.4759,
							25.2296,
							200
						],
						[
							33.9846,
							32.1808,
							61
						],
						[
							29.9794,
							35.1816,
							200
						]
					],
					r: 0,
					smooth: .6
				}
			},
			r: {
				pivot: [14.719, 20],
				outer: {
					pts: [
						[
							15.7933,
							9.2297,
							200
						],
						[
							7.2996,
							14.0876,
							200
						],
						[
							-5.7025,
							18.7306,
							200
						],
						[
							-7.704,
							29.2292,
							145
						],
						[
							-1.7216,
							34.3118,
							200
						],
						[
							7.2972,
							30.7305,
							200
						],
						[
							22.238,
							11.171,
							200
						]
					],
					r: 0,
					smooth: .6
				},
				inner: {
					pts: [
						[
							8.2949,
							32.2335,
							200
						],
						[8.7999, 20.2325],
						[
							-2.7029,
							25.2296,
							200
						],
						[
							-5.2116,
							32.1808,
							61
						],
						[
							-1.2064,
							35.1816,
							200
						]
					],
					r: 0,
					smooth: .6
				}
			}
		},
		horn: "cow"
	},
	{
		id: "lion",
		label: "小狮子",
		emoji: "🦁",
		defaultTail: "tassel",
		defaultFace: {
			eyeId: "eye7",
			mouthId: "mouth6",
			tuftId: "tuft1",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "cub",
			muzzleScale: .96,
			brow: {
				shape: "dot",
				scale: .85,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1,
				gap: -1.2,
				offsetY: -1
			}
		},
		ears: {
			l: {
				pivot: [13.499, 15],
				outer: {
					pts: [
						[7.534, 8.667],
						[20.2049, 2.9812],
						[25.9185, 15.7141],
						[13.2476, 21.3999]
					],
					r: 8,
					smooth: 0
				},
				inner: {
					pts: [
						[12.4791, 11.4181],
						[17.267, 8.1407],
						[20.5627, 15.4852],
						[13.2547, 18.7645]
					],
					r: 8,
					smooth: 0
				}
			},
			r: {
				pivot: [16.719, 15],
				outer: {
					pts: [
						[22.687, 8.667],
						[10.0143, 2.9804],
						[4.2991, 15.717],
						[16.9718, 21.4035]
					],
					r: 8,
					smooth: 0
				},
				inner: {
					pts: [
						[17.7419, 11.4181],
						[12.954, 8.1407],
						[9.6583, 15.4852],
						[16.9663, 18.7645]
					],
					r: 8,
					smooth: 0
				}
			}
		},
		halo: {
			r: 4,
			pts: [
				[33.221, -9.6],
				[42.2408, -2.8889],
				[53.721, -4.576],
				[57.8637, 5.361],
				[68.728, 9.15],
				[66.8835, 19.6501],
				[74.221, 27.9],
				[66.8835, 36.1499],
				[68.728, 46.65],
				[57.8637, 50.439],
				[53.721, 60.376],
				[42.2408, 58.6889],
				[33.221, 65.4],
				[24.2012, 58.6889],
				[12.721, 60.376],
				[8.5783, 50.439],
				[-2.286, 46.65],
				[-.4415, 36.1499],
				[-7.779, 27.9],
				[-.4415, 19.6501],
				[-2.286, 9.15],
				[8.5783, 5.361],
				[12.721, -4.576],
				[24.2012, -2.8889]
			]
		}
	},
	{
		id: "hedgehog",
		label: "小刺猬",
		emoji: "🦔",
		defaultTail: "none",
		defaultFace: {
			eyeId: "eye1",
			mouthId: "mouth24",
			tuftId: "none",
			faceMarking: "none",
			darkMuzzle: true
		},
		defaultProportions: {
			headShape: "cub",
			muzzleScale: 1.03,
			brow: {
				shape: "dot",
				scale: .85,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1.14,
				gap: -1,
				offsetY: -2
			}
		},
		ears: {
			l: {
				pivot: [13.499, 15],
				outer: {
					pts: [
						[8.72, 7.4],
						[18.756, 2.8966],
						[23.2813, 12.9816],
						[13.2454, 17.485]
					],
					r: 5,
					smooth: 0
				},
				inner: {
					pts: [
						[12.6362, 9.583],
						[16.4335, 6.9803],
						[19.0455, 12.8012],
						[13.252, 15.4009]
					],
					r: 5,
					smooth: 0
				}
			},
			r: {
				pivot: [16.719, 15],
				outer: {
					pts: [
						[22.501, 7.4],
						[12.465, 2.8966],
						[7.9412, 12.9782],
						[17.9771, 17.4816]
					],
					r: 5,
					smooth: 0
				},
				inner: {
					pts: [
						[18.5848, 9.583],
						[14.7875, 6.9803],
						[12.1755, 12.8012],
						[17.969, 15.4009]
					],
					r: 5,
					smooth: 0
				}
			}
		},
		halo: {
			r: 2,
			pts: [
				[32.5, -9.6],
				[39.87, -2.78],
				[49.47, -6.1],
				[53.35, 3.03],
				[63.51, 3.78],
				[63.22, 13.65],
				[72.19, 18.34],
				[67.77, 27.25],
				[74, 35.07],
				[66.23, 41.46],
				[68.64, 51.06],
				[58.86, 53.84],
				[57.03, 63.56],
				[46.93, 62.25],
				[41.18, 70.4],
				[32.5, 65.22],
				[23.82, 70.4],
				[18.07, 62.25],
				[7.97, 63.56],
				[6.14, 53.84],
				[-3.64, 51.06],
				[-1.23, 41.46],
				[-9, 35.07],
				[-2.78, 27.25],
				[-7.19, 18.34],
				[1.78, 13.65],
				[1.49, 3.78],
				[11.65, 3.03],
				[15.53, -6.1],
				[25.13, -2.78]
			]
		}
	},
	{
		id: "smallear",
		label: "小圆耳",
		emoji: "🐻",
		defaultTail: "pom",
		defaultFace: {
			eyeId: "eye1",
			mouthId: "mouth1",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "round",
			muzzleScale: 1.04,
			brow: {
				shape: "oval",
				scale: 1,
				angle: 0,
				gap: 0
			}
		},
		ears: {
			l: {
				outer: {
					pts: map100ToEar(SMALLEAR_L_OUT, EAR_OX.l),
					r: 6,
					smooth: 0
				},
				inner: {
					pts: map100ToEar(SMALLEAR_L_IN, EAR_OX.l),
					r: 6,
					smooth: 0
				},
				pivot: [14, 14]
			},
			r: {
				outer: {
					pts: map100ToEar(mirror100(SMALLEAR_L_OUT), EAR_OX.r),
					r: 6,
					smooth: 0
				},
				inner: {
					pts: map100ToEar(mirror100(SMALLEAR_L_IN), EAR_OX.r),
					r: 6,
					smooth: 0
				},
				pivot: [17, 14]
			}
		}
	},
	{
		id: "dragon",
		label: "小龙",
		emoji: "🐉",
		noEars: true,
		defaultTail: "stick",
		defaultFace: {
			eyeId: "eye1",
			mouthId: "mouth16",
			tuftId: "none",
			faceMarking: "none"
		}
	},
	{
		id: "snake",
		label: "小蛇",
		emoji: "🐍",
		defaultTail: "none",
		defaultFace: {
			eyeId: "eye1",
			mouthId: "mouth16",
			tuftId: "none",
			faceMarking: "snake"
		},
		defaultProportions: {
			headShape: "round",
			muzzleScale: 1,
			brow: {
				shape: "none",
				scale: 1,
				angle: 0,
				gap: 0
			},
			eye: {
				scale: 1.04,
				gap: 4.5,
				offsetY: -.9
			}
		},
		noEars: true,
		isSnakeBody: true
	},
	{
		id: "seal",
		label: "小海豹",
		emoji: "🦭",
		noEars: true,
		defaultTail: "none",
		defaultFace: {
			eyeId: "candy",
			mouthId: "default",
			tuftId: "none",
			faceMarking: "none"
		},
		defaultProportions: {
			headShape: "round",
			muzzleScale: 1.13,
			brow: {
				...DEFAULT_BROW,
				scale: 1.2
			},
			eye: {
				scale: 1.08,
				gap: -.9,
				offsetY: 0
			}
		}
	},
	{
		id: "kiwi",
		label: "几维鸟",
		emoji: "🥝",
		noEars: true,
		defaultTail: "none",
		defaultFace: {
			eyeId: "candy",
			mouthId: "default",
			tuftId: "none",
			faceMarking: "none"
		}
	},
	{
		id: "bird",
		label: "小鸟",
		emoji: "🐦",
		noEars: true,
		defaultTail: "none",
		defaultFace: {
			eyeId: "candy",
			mouthId: "default",
			tuftId: "none",
			faceMarking: "none"
		}
	}
];
/** Verbatim coiled body + curled tail + 5 curved belly scale lines from `蛇蛇.chibi.json`, mapped to desk-pet 66-space! */
var mapSnakePt = (p) => {
	const x = +(p[0] * .66).toFixed(3);
	const y = +(50.5 + (p[1] - 69.44) * .48).toFixed(3);
	return p.length === 3 ? [
		x,
		y,
		+(p[2] * .56).toFixed(2)
	] : [x, y];
};
[
	[
		82.54,
		96.64,
		82.97
	],
	[
		97.4,
		82.97,
		99.21
	],
	[
		109.13,
		93.79,
		3.61
	],
	[
		97.4,
		96.64,
		82.97
	],
	[
		87.48,
		121.75,
		82.97
	],
	[64.03, 121.75],
	[62.23, 93.79]
].map(mapSnakePt), [
	[
		83.06,
		92.96,
		82.97
	],
	[
		99.65,
		81.44,
		99.21
	],
	[
		109.79,
		93.76,
		3.61
	],
	[
		97.79,
		94.98,
		82.97
	],
	[
		84.54,
		118.51,
		82.97
	],
	[61.31, 115.32],
	[63.33, 87.38]
].map(mapSnakePt), [
	[30.16, 69.44],
	[69.84, 69.44],
	[
		82.47,
		123.55,
		19.84
	],
	[
		17.54,
		123.55,
		19.84
	]
].map(mapSnakePt), [
	[35.67, 69.44],
	[64.33, 69.44],
	[
		73.44,
		125.36,
		14.43
	],
	[
		26.55,
		125.36,
		14.43
	]
].map(mapSnakePt), [
	82.2,
	91.2,
	100.2,
	109.2,
	118.2
].map((y100) => {
	const ySide = (50.5 + (y100 - 69.44) * .48).toFixed(2);
	return `M 13.20 ${ySide} Q 33.00 ${(50.5 + (y100 - 2.2 - 69.44) * .48).toFixed(2)} 52.80 ${ySide}`;
});
var isShortTail = (id) => id === "pom" || id === "deerTuft" || id === "woolTuft";
/** Short puffs and the rolled squirrel tail have no end to hang things on. */
var hasTailTip = (id) => id !== "none" && id !== "squirrel" && !isShortTail(id);
var shortTail = {
	spec: {
		root: [33, 63],
		length: 10,
		width: [4.2, 10],
		shape: "cat",
		samples: 8,
		stiffness: [420, 360],
		damping: .68
	},
	poseMod: {
		direction: -18,
		curl: -24,
		sBend: 0,
		amplitude: 8,
		tipGain: 1,
		wavelength: .3,
		period: 1.6
	}
};
var TAIL_PRESETS = {
	none: {
		label: "无",
		spec: {
			root: [40, 63],
			length: .1,
			width: [.1, .1],
			shape: "cat",
			samples: 4,
			stiffness: [300, 120],
			damping: .6
		}
	},
	pom: {
		label: "小圆尾",
		...shortTail
	},
	deerTuft: {
		label: "鹿尾朵",
		...shortTail
	},
	woolTuft: {
		label: "羊毛穗",
		...shortTail
	},
	cat: {
		label: "长猫尾",
		spec: {
			root: [36, 61],
			length: 29,
			width: [2.8, 4.6],
			shape: "cat",
			samples: 16,
			stiffness: [300, 120],
			damping: .6
		}
	},
	plume: {
		label: "毛毛蓬尾",
		spec: {
			root: [35, 62],
			length: 35,
			width: [3.2, 10.6],
			shape: "plume",
			hasTip: true,
			samples: 16,
			stiffness: [230, 95],
			damping: .58
		},
		poseMod: {
			direction: 5,
			curl: -56,
			sBend: 13,
			amplitude: 14,
			tipGain: 1.35,
			wavelength: .7,
			period: 2.8
		}
	},
	dog: {
		label: "摇摇狗尾",
		spec: {
			root: [33, 63],
			length: 28,
			width: [5, 7.5],
			shape: "dog",
			samples: 14,
			stiffness: [340, 160],
			damping: .52
		},
		poseMod: {
			direction: 0,
			curl: -57,
			sBend: 10,
			amplitude: 18,
			tipGain: 1.4,
			wavelength: .42,
			period: 1.15
		}
	},
	squirrel: {
		label: "棉花糖卷尾",
		spec: {
			root: [36, 65],
			length: DEFAULT_SQUIRREL_TAIL.length,
			width: [3.6, 17.8],
			samples: 20,
			stiffness: [230, 120],
			damping: .68
		}
	},
	curl: {
		label: "小卷尾",
		spec: {
			root: [36, 62],
			length: 13,
			width: [1.3, 1.1],
			samples: 12,
			stiffness: [320, 180],
			damping: .66
		},
		poseMod: {
			direction: 0,
			curl: -12,
			sBend: 12,
			amplitude: 14,
			tipGain: 1,
			wavelength: .45,
			period: 1.6
		}
	},
	tassel: {
		label: "毛穗尾",
		spec: {
			root: [36, 61],
			length: 22,
			width: [1.45, 1.15],
			samples: 16,
			stiffness: [310, 170],
			damping: .66
		},
		poseMod: {
			direction: -12,
			curl: -18,
			sBend: 65,
			amplitude: 12,
			tipGain: 1.25,
			wavelength: .45,
			period: 1.6
		}
	},
	stick: {
		label: "棍棍尖尾",
		spec: {
			root: [36, 61],
			length: 21,
			width: [4, .25],
			shape: "taper",
			samples: 16,
			stiffness: [380, 220],
			damping: .55
		},
		poseMod: {
			direction: -52,
			curl: -12,
			sBend: 4,
			amplitude: 24,
			tipGain: 1.25,
			wavelength: .24,
			period: .85
		}
	}
};
//#endregion
//#region src/studio/drawingParts.ts
function drawingParts(doc, fallbackTitle) {
	const parts = Array.isArray(doc.parts) ? doc.parts : [];
	const axis = typeof doc.axis === "number" ? doc.axis : 50;
	const title = doc.title?.trim() || fallbackTitle;
	const byName = (re) => parts.find((p) => re.test(p.name));
	return {
		doc,
		parts,
		axis,
		title,
		byName
	};
}
function ptsBounds(pts) {
	if (!pts?.length) return null;
	const xs = pts.map((v) => v[0]);
	const ys = pts.map((v) => v[1]);
	const minX = Math.min(...xs);
	const maxX = Math.max(...xs);
	const minY = Math.min(...ys);
	const maxY = Math.max(...ys);
	return {
		minX,
		maxX,
		minY,
		maxY,
		w: maxX - minX,
		h: maxY - minY,
		cx: (minX + maxX) / 2,
		cy: (minY + maxY) / 2
	};
}
//#endregion
//#region src/studio/species.ts
function inferBody({ byName, parts, title, doc }) {
	const headPart = parts.find((p) => partRole(p.name) === "head");
	const headB = ptsBounds(headPart?.pts) ?? {
		minX: 0,
		maxX: 100,
		minY: 0,
		maxY: 78,
		w: 100,
		h: 78,
		cx: 50,
		cy: 39
	};
	const earPart = byName(/^(左耳|右耳|左垂耳|右垂耳)$/);
	const earB = ptsBounds(earPart?.pts);
	const hasHorns = parts.some((p) => partRole(p.name) === "horn");
	const isLongDroopEar = !!(earB && (earB.maxY > headB.maxY + 12 || /垂耳/.test(earPart?.name ?? "")));
	const isLateralEar = !!(earB && !isLongDroopEar && earB.w > earB.h * .9 && earB.cy > headB.minY + headB.h * .35);
	const rig = doc.rig;
	const template = isDragon(doc) ? "dragon" : rig?.body ? void 0 : speciesOf(doc.from) ?? speciesOf(title);
	const known = !!(rig?.species ?? template);
	function inferSpecies() {
		if (rig?.species) return rig.species;
		if (template) return template;
		if (rig?.body === "bird") return /几维/.test(title) ? "kiwi" : "bird";
		if (rig?.body === "snake") return "snake";
		if (rig?.body === "seal") return "seal";
		if (parts.some((p) => partRole(p.name) === "snakeBody")) return "snake";
		if (parts.some((p) => partRole(p.name) === "beak")) return "bird";
		if (rig?.ear === "halfLop" || byName(/^[左右]耳折尖$/) || /半垂耳/.test(title)) return "halfLop";
		if (rig?.ear === "lop" || isLongDroopEar) return "lop";
		if (rig?.ear === "round") return "bear";
		if (rig?.ear === "lateral" || isLateralEar || hasHorns && parts.some((p) => partRole(p.name) === "hoof")) return "sheep";
		if (earB && earB.minY < headB.minY - headB.h * .45 && earB.h > earB.w * 1.5) return "rabbit";
		return "cat";
	}
	const species = inferSpecies();
	const noEars = rig?.ear === "none" || !rig?.species && !earPart && species !== "bird" && species !== "kiwi" && species !== "snake" && species !== "seal";
	const preset = SPECIES_PRESETS.find((p) => p.id === species);
	const rabbit = species === "lop" || species === "halfLop" || species === "rabbit";
	const headShape = preset?.defaultProportions?.headShape ?? "cat";
	const newAnimal = !!rig?.body && !known;
	return {
		known,
		newAnimal,
		species,
		rabbit,
		noEars,
		headShape,
		horn: rig?.horn ?? (known ? preset?.horn ?? "none" : hasHorns && !newAnimal ? species === "sheep" ? "sheep" : "cow" : "none"),
		tailKind: rig?.tail ?? (newAnimal && !byName(/尾/) ? "none" : known || rabbit || species === "sheep" ? preset?.defaultTail ?? "pom" : byName(/尾/) ? "cat" : "pom"),
		headPart,
		headB,
		earPart
	};
}
//#endregion
//#region src/studio/importAnswers.ts
var animalChoices = SPECIES_PRESETS.map(({ id, label, emoji }) => ({
	id,
	label,
	emoji
}));
var mountGroup = (doc, group) => {
	const seen = /* @__PURE__ */ new Set();
	for (let key = group; key && !seen.has(key); key = doc.pose?.[key]?.parent) {
		if (mountOf(key)) return key;
		seen.add(key);
	}
};
var looseKey = (p) => p.group ?? p.name.replace(/\d+$/, "");
var isLoose = (doc, p) => !partRole(p.name) && !p.clip && !mountGroup(doc, p.group);
/** What the drawing already answers, so the form only needs a nod. */
function readImportQuestions(text) {
	const doc = JSON.parse(text);
	const title = doc.title ?? "";
	const named = templateNames.find((name) => title.startsWith(name.replace(/\d+$/, "")));
	const animal = doc.rig?.species ?? (isDragon(doc) ? "dragon" : doc.rig?.body ? "new" : speciesOf(doc.from) ?? speciesOf(title) ?? speciesOf(named));
	const parts = doc.parts ?? [];
	const loose = /* @__PURE__ */ new Map();
	for (const p of parts) if (isLoose(doc, p)) loose.set(looseKey(p), (loose.get(looseKey(p)) ?? 0) + 1);
	return {
		animal,
		sorted: new Set(parts.flatMap((p) => mountGroup(doc, p.group) ?? [])).size,
		loose: [...loose].map(([key, count]) => ({
			key,
			count
		}))
	};
}
/** What the pet cannot place the way it was drawn, in words for whoever ran the command. */
function importNotes(text) {
	const doc = JSON.parse(text);
	const notes = readImportQuestions(text).loose.map((l) => l.key).filter((key) => key.includes("·")).map((key) => `「${key}」：没有「${key.split("·")[0]}」这个挂点，先自动放了。能用的有：${mountNames.join("、")}`);
	const { tailKind } = inferBody(drawingParts(doc, ""));
	const tips = new Set((doc.parts ?? []).map((p) => mountGroup(doc, p.group)).filter((g) => mountOf(g) === "尾尖"));
	if (!hasTailTip(tailKind)) for (const g of tips) notes.push(`「${g}」：这只的尾巴是「${TAIL_PRESETS[tailKind].label}」，没有尾尖可挂，先放在身后不动。要跟着甩，把 rig.tail 换成 stick、cat、plume 或 dog`);
	return notes;
}
/** Writes the answers into the drawing, in the fields the importer already reads. */
function applyImportAnswers(text, { animal, mounts }) {
	const doc = JSON.parse(text);
	if (animal !== readImportQuestions(text).animal || animal !== "new" && !doc.rig?.species) {
		const { species: _, ...rig } = doc.rig ?? {};
		delete doc.from;
		if (animal === "new") doc.rig = {
			...rig,
			body: rig.body ?? "quadruped"
		};
		else if (animal === "dragon") {
			doc.from = "小龙";
			doc.rig = {
				...rig,
				species: "dragon",
				body: "quadruped",
				muzzle: rig.muzzle ?? "reptile"
			};
		} else {
			const template = templateNames.find((name) => speciesOf(name) === animal);
			const { body: _body, ...rest } = rig;
			doc.rig = template ? rest : {
				...rest,
				species: animal
			};
			if (template) doc.from = template;
			if (!Object.keys(doc.rig).length) delete doc.rig;
		}
	}
	const picked = (doc.parts ?? []).filter((p) => isLoose(doc, p) && mounts[looseKey(p)]);
	const renamed = /* @__PURE__ */ new Map();
	for (const p of picked) {
		const key = looseKey(p), group = `${mounts[key]}·${key}`;
		if (p.group) renamed.set(p.group, group);
		p.group = group;
	}
	for (const p of doc.parts ?? []) if (p.mirrorGroup) p.mirrorGroup = renamed.get(p.mirrorGroup) ?? p.mirrorGroup;
	if (doc.pose) doc.pose = Object.fromEntries(Object.entries(doc.pose).map(([key, pose]) => [renamed.get(key) ?? key, pose.parent && renamed.has(pose.parent) ? {
		...pose,
		parent: renamed.get(pose.parent)
	} : pose]));
	for (const p of picked) doc.pose = {
		[p.group]: {},
		...doc.pose
	};
	readMotions(doc.motions);
	return JSON.stringify(doc, null, 2);
}
//#endregion
export { animalChoices, applyImportAnswers, importNotes, mountNames, readImportQuestions };
