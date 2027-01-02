(()=>{"use strict";
const SHOTS={"clean":{"wa":{"w":1440,"h":900,"n":[{"x":48.953125,"y":32.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":101},"tb":{"w":390,"h":690,"n":[{"x":20,"y":24.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":80},"ta":{"w":390,"h":865,"n":[{"x":20,"y":24.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":80},"wb":{"w":1280,"h":640,"n":[{"x":43.515625,"y":32.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":101},"wc":{"w":900,"h":860,"n":[{"x":30.59375,"y":32.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":101},"tm":{"w":390,"h":775,"n":[{"x":20,"y":24.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":80},"wd":{"w":1180,"h":860,"n":[{"x":40.109375,"y":32.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":101},"we":{"w":1440,"h":800,"n":[{"x":48.953125,"y":32.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":101},"tf":{"w":720,"h":750,"n":[{"x":24.46875,"y":24.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":80},"wf":{"w":860,"h":728,"n":[{"x":29.234375,"y":32.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":101},"tg":{"w":673,"h":841,"n":[{"x":22.875,"y":24.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":80},"th":{"w":720,"h":1036,"n":[{"x":24.46875,"y":24.5,"w":66.15625,"h":23,"fs":19,"lh":28.5,"ls":-0.76,"fw":"800","ff":"sans","c":"rgb(20, 21, 26)","al":"start"}],"foot":80}},"hair":{"ta":{"w":390,"h":865},"tb":{"w":390,"h":690},"wa":{"w":1440,"h":900},"wb":{"w":1280,"h":640},"wc":{"w":900,"h":860}},"bistro":{"ta":{"w":390,"h":865},"tb":{"w":390,"h":690},"wa":{"w":1440,"h":900},"wb":{"w":1280,"h":640},"wc":{"w":900,"h":860}},"flower":{"ta":{"w":390,"h":865},"tb":{"w":390,"h":690},"wa":{"w":1440,"h":900},"wb":{"w":1280,"h":640},"wc":{"w":900,"h":860}}},WK={"ar":{"wide":1.7777777777777777,"tall":0.5717916137229987,"topwide":1.7777777777777777,"toptall":0.5714285714285714},"pcAR":1.5545454545454547,"phAR":0.4506949040370615,"ax":0.94,"top":["clean","hair","bistro","flower"],"wide":[{"p":0.0,"d":[[0.7425,0.41356],[0.82319,0.41641],[0.82633,0.76069],[0.74491,0.76481]],"e":[[0.74203,0.41812],[0.74442,0.76666]],"s":[[0.46357,0.30151],[0.84402,0.30151],[0.84482,0.38319],[0.46349,0.38319]]},{"p":1.0,"d":[[0.71718,0.38991],[0.80791,0.39353],[0.81104,0.77834],[0.71943,0.78346]],"e":[[0.717,0.39527],[0.71923,0.78524]],"s":[[0.4048,0.26439],[0.83102,0.26439],[0.83182,0.35587],[0.40457,0.35587]]},{"p":1.5,"d":[[0.70448,0.37718],[0.80069,0.38125],[0.8038,0.78805],[0.70664,0.79375]],"e":[[0.70502,0.38256],[0.70717,0.79609]],"s":[[0.37389,0.24433],[0.82503,0.24433],[0.82583,0.34114],[0.37357,0.34114]]},{"p":2.0,"d":[[0.69174,0.36379],[0.79376,0.36838],[0.79685,0.79839],[0.69381,0.80473]],"e":[[0.69397,0.36844],[0.69606,0.80876]],"s":[[0.34187,0.22318],[0.81939,0.22318],[0.8202,0.32563],[0.34147,0.32563]]},{"p":2.5,"d":[[0.67897,0.3497],[0.78712,0.35487],[0.79019,0.80938],[0.68093,0.81644]],"e":[[0.6842,0.35266],[0.68625,0.82352]],"s":[[0.30868,0.20087],[0.81413,0.20087],[0.81494,0.3093],[0.30819,0.3093]]},{"p":3.0,"d":[[0.66613,0.33487],[0.78079,0.34069],[0.78384,0.82105],[0.66799,0.82892]],"e":[[0.67631,0.33494],[0.67833,0.84071]],"s":[[0.27423,0.17733],[0.80925,0.17733],[0.81006,0.29209],[0.27364,0.29209]]},{"p":3.5,"d":[[0.65323,0.31925],[0.77477,0.3258],[0.77781,0.83345],[0.65498,0.8422]],"e":[[0.67106,0.31499],[0.67309,0.86067]],"s":[[0.23845,0.1525],[0.80478,0.1525],[0.80559,0.27394],[0.23775,0.27394]]},{"p":4.0,"d":[[0.64026,0.30279],[0.76909,0.31017],[0.7721,0.84659],[0.64188,0.85634]],"e":[[0.66935,0.29252],[0.67144,0.88369]],"s":[[0.20124,0.12627],[0.80072,0.12627],[0.80153,0.25481],[0.20044,0.25481]]},{"p":4.5,"d":[[0.6272,0.28544],[0.76374,0.29374],[0.76673,0.86052],[0.62869,0.87138]],"e":[[0.67209,0.26731],[0.6743,0.91003]],"s":[[0.16252,0.09858],[0.7971,0.09858],[0.79791,0.23462],[0.1616,0.23462]]},{"p":5.0,"d":[[0.61404,0.26714],[0.75874,0.27647],[0.76171,0.87528],[0.61539,0.88737]],"e":[[0.68012,0.2392],[0.68254,0.93978]],"s":[[0.12219,0.06933],[0.79394,0.06933],[0.79475,0.21331],[0.12114,0.21331]]},{"p":5.5,"d":[[0.60077,0.24783],[0.75411,0.25833],[0.75705,0.8909],[0.60198,0.90435]],"e":[[0.69399,0.20818],[0.69671,0.97286]],"s":[[0.08014,0.03842],[0.79124,0.03842],[0.79206,0.19082],[0.07897,0.19082]]},{"p":6.0,"d":[[0.58737,0.22746],[0.74985,0.23926],[0.75277,0.90742],[0.58843,0.9224]],"e":[[0.71386,0.17442],[0.71698,1.00897]],"s":[[0.03627,0.00575],[0.78905,0.00575],[0.78986,0.16706],[0.03496,0.16706]]},{"p":6.5,"d":[[0.57383,0.20594],[0.74598,0.21921],[0.74888,0.92488],[0.57473,0.94155]],"e":[[0.73928,0.13822],[0.74291,1.04764]],"s":[[-0.00955,-0.02879],[0.78737,-0.02879],[0.78819,0.14196],[-0.011,0.14196]]},{"p":7.0,"d":[[0.56013,0.18322],[0.74252,0.19813],[0.74539,0.94332],[0.56087,0.96188]],"e":[[0.76924,0.09997],[0.77347,1.08828]],"s":[[-0.05743,-0.06531],[0.78623,-0.06531],[0.78705,0.11543],[-0.05903,0.11543]]},{"p":7.5,"d":[[0.54626,0.15922],[0.73947,0.17597],[0.74231,0.9628],[0.54684,0.98345]],"e":[[0.80222,0.05999],[0.80711,1.13044]],"s":[[-0.10751,-0.10394],[0.78565,-0.10394],[0.78648,0.08739],[-0.10927,0.08739]]},{"p":8.0,"d":[[0.5322,0.13385],[0.73685,0.15267],[0.73967,0.98334],[0.53261,1.00633]],"e":[[0.83642,0.0184],[0.84199,1.17394]],"s":[[-0.15992,-0.1448],[0.78567,-0.1448],[0.7865,0.05774],[-0.16184,0.05774]]},{"p":8.5,"d":[[0.51794,0.10705],[0.73469,0.12819],[0.73748,1.00501],[0.51816,1.03059]],"e":[[0.87003,-0.02512],[0.87628,1.21914]],"s":[[-0.21483,-0.18804],[0.78631,-0.18804],[0.78715,0.02639],[-0.21691,0.02639]]},{"p":9.0,"d":[[0.50344,0.07871],[0.73298,0.10244],[0.73574,1.02785],[0.50348,1.05631]],"e":[[0.90144,-0.07139],[0.90834,1.26705]],"s":[[-0.27238,-0.2338],[0.7876,-0.2338],[0.78844,-0.00678],[-0.27463,-0.00678]]},{"p":9.5,"d":[[0.48869,0.04874],[0.73176,0.07539],[0.73449,1.05191],[0.48855,1.08357]],"e":[[0.92924,-0.12183],[0.93674,1.31939]],"s":[[-0.33274,-0.28223],[0.78957,-0.28223],[0.79042,-0.04187],[-0.33517,-0.04187]]},{"p":10.0,"d":[[0.47367,0.01705],[0.73103,0.04695],[0.73374,1.07724],[0.47334,1.11245]],"e":[[0.95192,-0.17846],[0.95995,1.37854]],"s":[[-0.3961,-0.3335],[0.79226,-0.3335],[0.79311,-0.079],[-0.3987,-0.079]]},{"p":11.0,"d":[[0.44272,-0.05192],[0.73113,-0.0143],[0.73378,1.13193],[0.44201,1.17548]],"e":[[0.99203,-0.31447],[1.0011,1.52186]],"s":[[-0.53256,-0.44527],[0.79992,-0.44527],[0.80078,-0.1599],[-0.53552,-0.1599]]},{"p":12.0,"d":[[0.41037,-0.12914],[0.73344,-0.08185],[0.73603,1.19236],[0.4093,1.2462]],"e":[[1.04565,-0.48473],[1.05608,1.70198]],"s":[[-0.68343,-0.57064],[0.8109,-0.57064],[0.81177,-0.25058],[-0.68674,-0.25058]]},{"p":13.0,"d":[[0.3764,-0.21561],[0.7381,-0.15625],[0.74062,1.259],[0.37497,1.3255]],"e":[[1.11823,-0.70246],[1.13047,1.93306]],"s":[[-0.8506,-0.71135],[0.82555,-0.71135],[0.82642,-0.35228],[-0.85424,-0.35228]]},{"p":14.0,"d":[[0.34054,-0.31247],[0.74528,-0.23806],[0.74772,1.33233],[0.3388,1.41441]],"e":[[1.21796,-0.98876],[1.23267,2.23779]],"s":[[-1.03621,-0.86934],[0.84427,-0.86934],[0.84515,-0.46639],[-1.04013,-0.46639]]},{"p":15.0,"d":[[0.3025,-0.421],[0.75515,-0.32785],[0.75747,1.41285],[0.3005,1.51408]],"e":[[1.35868,-1.37934],[1.37689,2.6546]],"s":[[-1.24267,-1.04681],[0.86753,-1.04681],[0.8684,-0.59445],[-1.24681,-0.59445]]},{"p":16.0,"d":[[0.26194,-0.54259],[0.76786,-0.42617],[0.77004,1.50108],[0.25976,1.62582]],"e":[[1.56581,-1.9397],[1.58933,3.25418]],"s":[[-1.47273,-1.24622],[0.89583,-1.24622],[0.89668,-0.73822],[-1.47697,-0.73822]]},{"p":17.0,"d":[[0.21852,-0.67881],[0.7836,-0.53354],[0.78559,1.59756],[0.21626,1.75112]],"e":[[1.89167,-2.80454],[1.92398,4.18245]],"s":[[-1.72946,-1.47032],[0.92977,-1.47032],[0.93058,-0.89963],[-1.73366,-0.89963]]},{"p":18.0,"d":[[0.17181,-0.83137],[0.80253,-0.65042],[0.80428,1.70282],[0.16961,1.89166]],"e":[[2.46377,-4.30194],[2.51304,5.79656]],"s":[[-2.01633,-1.72221],[0.97001,-1.72221],[0.97075,-1.08085],[-2.02031,-1.08085]]},{"p":19.0,"d":[[0.12139,-1.00213],[0.82481,-0.77719],[0.82626,1.81744],[0.1194,2.04942]],"e":[[3.6955,-7.49535],[3.78878,9.26436]],"s":[[-2.33723,-2.00529],[1.01731,-2.00529],[1.01796,-1.28426],[-2.34076,-1.28426]]},{"p":20.0,"d":[[0.06678,-1.19308],[0.85061,-0.91409],[0.8517,1.94201],[0.06517,2.22667]],"e":[[8.10824,-18.86974],[8.45156,21.88129]],"s":[[-2.69647,-2.32328],[1.07254,-2.32328],[1.07305,-1.51245],[-2.69929,-1.51245]]},{"p":21.0,"d":[[0.00749,-1.40631],[0.88009,-1.06115],[0.88077,2.07721],[0.00642,2.42615]],"e":[[-28.58329,75.4707],[-26.25416,-71.86312]],"s":[[-3.09874,-2.68016],[1.13668,-2.68016],[1.13701,-1.76816],[-3.1006,-1.76816]]},{"p":22.0,"d":[[-0.05692,-1.64379],[0.91342,-1.21804],[0.91368,2.22387],[-0.05737,2.65122]],"e":[[-4.92757,14.60393],[-4.89848,-14.15051]],"s":[[-3.54893,-3.07988],[1.21084,-3.07988],[1.21098,-2.05415],[-3.5497,-2.05415]]},{"p":23.0,"d":[[-0.12654,-1.90672],[0.95094,-1.38352],[0.95094,2.38352],[-0.12654,2.90672]],"e":[[-2.64318,8.69644],[-2.64318,-8.04082]],"s":[[-4.05116,-3.52525],[1.29645,-3.52525],[1.29645,-2.37229],[-4.05116,-2.37229]]}],"topwide":{"pc":[[0.44704,0.24761],[0.77048,0.24761],[0.77761,0.61584],[0.44564,0.61584]],"ph":[[0.85741,0.38231],[0.95026,0.38353],[0.95091,0.73674],[0.85534,0.72986]]},"tall":[{"p":0.0,"d":[[0.69767,0.48814],[0.87702,0.48997],[0.88411,0.72892],[0.70146,0.73161]],"e":[[0.70065,0.4912],[0.70447,0.73302]],"s":[[0.10315,0.41141],[0.91411,0.41141],[0.91594,0.46731],[0.10139,0.46731]]},{"p":1.0,"d":[[0.66942,0.47259],[0.86352,0.47475],[0.8704,0.73249],[0.67269,0.7356]],"e":[[0.67298,0.476],[0.67629,0.73701]],"s":[[0.02706,0.3897],[0.90358,0.3897],[0.90538,0.45008],[0.02495,0.45008]]},{"p":1.5,"d":[[0.65528,0.46455],[0.8572,0.46691],[0.86397,0.73458],[0.65828,0.73792]],"e":[[0.65955,0.46791],[0.66262,0.73969]],"s":[[-0.01246,0.37839],[0.89883,0.37839],[0.90061,0.44115],[-0.01475,0.44115]]},{"p":2.0,"d":[[0.64111,0.45634],[0.85118,0.4589],[0.85783,0.73688],[0.64385,0.74048]],"e":[[0.64701,0.45922],[0.64985,0.74322]],"s":[[-0.05303,0.36677],[0.89444,0.36677],[0.8962,0.432],[-0.05551,0.432]]},{"p":2.5,"d":[[0.62692,0.44793],[0.84545,0.45071],[0.852,0.73941],[0.62938,0.74327]],"e":[[0.63607,0.44986],[0.63873,0.74768]],"s":[[-0.0947,0.35482],[0.89041,0.35482],[0.89216,0.42262],[-0.09736,0.42262]]},{"p":3.0,"d":[[0.6127,0.43932],[0.84003,0.44234],[0.84647,0.74216],[0.61489,0.74631]],"e":[[0.62788,0.43976],[0.63041,0.75313]],"s":[[-0.13751,0.34252],[0.88677,0.34252],[0.8885,0.41301],[-0.14036,0.41301]]},{"p":3.5,"d":[[0.59844,0.4305],[0.83492,0.43378],[0.84125,0.74515],[0.60035,0.74961]],"e":[[0.62383,0.42885],[0.62632,0.75964]],"s":[[-0.18151,0.32986],[0.8835,0.32986],[0.88522,0.40314],[-0.18456,0.40314]]},{"p":4.0,"d":[[0.58414,0.42146],[0.83014,0.42503],[0.83635,0.74837],[0.58576,0.75317]],"e":[[0.62544,0.41711],[0.628,0.76723]],"s":[[-0.22678,0.31682],[0.88064,0.31682],[0.88234,0.393],[-0.23002,0.393]]},{"p":4.5,"d":[[0.56978,0.41218],[0.82568,0.41606],[0.83178,0.75184],[0.57112,0.757]],"e":[[0.63413,0.40452],[0.63691,0.77585]],"s":[[-0.27336,0.30339],[0.87818,0.30339],[0.87986,0.38259],[-0.27679,0.38259]]},{"p":5.0,"d":[[0.55537,0.40267],[0.82155,0.40688],[0.82754,0.75557],[0.55642,0.76111]],"e":[[0.65098,0.39116],[0.65416,0.78541]],"s":[[-0.32131,0.28954],[0.87614,0.28954],[0.8778,0.37189],[-0.32494,0.37189]]},{"p":5.5,"d":[[0.54088,0.3929],[0.81777,0.39748],[0.82364,0.75956],[0.54166,0.76551]],"e":[[0.67647,0.37714],[0.68024,0.79573]],"s":[[-0.37069,0.27527],[0.87453,0.27527],[0.87618,0.36088],[-0.37452,0.36088]]},{"p":6.0,"d":[[0.52632,0.38286],[0.81433,0.38784],[0.8201,0.76382],[0.52682,0.77022]],"e":[[0.71024,0.36262],[0.7148,0.80655]],"s":[[-0.42158,0.26053],[0.87337,0.26053],[0.875,0.34956],[-0.4256,0.34956]]},{"p":6.5,"d":[[0.51168,0.37255],[0.81126,0.37796],[0.81691,0.76835],[0.5119,0.77523]],"e":[[0.75105,0.34779],[0.75654,0.81763]],"s":[[-0.47404,0.24533],[0.87266,0.24533],[0.87428,0.33791],[-0.47825,0.33791]]},{"p":7.0,"d":[[0.49694,0.36195],[0.80855,0.36782],[0.81409,0.77318],[0.49689,0.78057]],"e":[[0.79678,0.33283],[0.80331,0.8287]],"s":[[-0.52813,0.22964],[0.87243,0.22964],[0.87402,0.32591],[-0.53254,0.32591]]},{"p":7.5,"d":[[0.48211,0.35105],[0.80622,0.35742],[0.81164,0.7783],[0.48178,0.78624]],"e":[[0.84476,0.31787],[0.85234,0.83963]],"s":[[-0.58395,0.21342],[0.87268,0.21342],[0.87426,0.31355],[-0.58854,0.31355]]},{"p":8.0,"d":[[0.46716,0.33982],[0.80428,0.34674],[0.80959,0.78373],[0.46657,0.79226]],"e":[[0.89208,0.30293],[0.90066,0.85038]],"s":[[-0.64156,0.19667],[0.87343,0.19667],[0.87499,0.30081],[-0.64633,0.30081]]},{"p":8.5,"d":[[0.4521,0.32827],[0.80272,0.33578],[0.80792,0.78947],[0.45125,0.79864]],"e":[[0.936,0.28791],[0.94547,0.8611]],"s":[[-0.70104,0.17936],[0.87469,0.17936],[0.87624,0.28767],[-0.70599,0.28767]]},{"p":9.0,"d":[[0.4369,0.31637],[0.80158,0.32452],[0.80666,0.79553],[0.4358,0.80539]],"e":[[0.97411,0.27258],[0.98429,0.87208]],"s":[[-0.76248,0.16146],[0.87649,0.16146],[0.87802,0.27412],[-0.7676,0.27412]]},{"p":9.5,"d":[[0.42157,0.30411],[0.80085,0.31295],[0.80581,0.80193],[0.42022,0.81253]],"e":[[1.00429,0.25659],[1.01498,0.88377]],"s":[[-0.82598,0.14295],[0.87885,0.14295],[0.88035,0.26015],[-0.83125,0.26015]]},{"p":10.0,"d":[[0.40608,0.29147],[0.80054,0.30107],[0.80539,0.80868],[0.40451,0.82007]],"e":[[1.02438,0.23955],[1.03535,0.89663]],"s":[[-0.89161,0.1238],[0.88177,0.1238],[0.88325,0.24572],[-0.89703,0.24572]]},{"p":11.0,"d":[[0.37462,0.26501],[0.80125,0.27629],[0.80586,0.82325],[0.37261,0.83641]],"e":[[1.0488,0.202],[1.05993,0.9262]],"s":[[-1.02967,0.08346],[0.88939,0.08346],[0.89083,0.21543],[-1.03534,0.21543]]},{"p":12.0,"d":[[0.34241,0.23683],[0.8038,0.25011],[0.80816,0.83933],[0.34004,0.85454]],"e":[[1.07828,0.16028],[1.08955,0.96017]],"s":[[-1.1775,0.04022],[0.89953,0.04022],[0.90092,0.1831],[-1.18336,0.1831]]},{"p":13.0,"d":[[0.30936,0.20681],[0.80829,0.22241],[0.81237,0.85704],[0.3067,0.87461]],"e":[[1.11409,0.11368],[1.12546,0.99922]],"s":[[-1.33598,-0.00618],[0.91236,-0.00618],[0.9137,0.14856],[-1.34193,0.14856]]},{"p":14.0,"d":[[0.27537,0.17477],[0.81482,0.1931],[0.81861,0.87647],[0.27251,0.89677]],"e":[[1.15731,0.06131],[1.16872,1.04426]],"s":[[-1.50606,-0.05601],[0.92808,-0.05601],[0.92935,0.1116],[-1.51201,0.1116]]},{"p":15.0,"d":[[0.24032,0.14058],[0.8235,0.16209],[0.82697,0.89775],[0.23736,0.92119]],"e":[[1.20927,0.00204],[1.22062,1.0964]],"s":[[-1.68878,-0.10957],[0.9469,-0.10957],[0.94809,0.07205],[-1.6946,0.07205]]},{"p":16.0,"d":[[0.2041,0.10405],[0.83446,0.12928],[0.83758,0.92101],[0.20116,0.94809]],"e":[[1.27166,-0.06554],[1.28279,1.15705]],"s":[[-1.88525,-0.16715],[0.96907,-0.16715],[0.97016,0.02968],[-1.8908,0.02968]]},{"p":17.0,"d":[[0.16658,0.06501],[0.84781,0.09458],[0.85054,0.94638],[0.16379,0.97767]],"e":[[1.34666,-0.14321],[1.35736,1.22804]],"s":[[-2.09665,-0.22907],[0.99484,-0.22907],[0.99581,-0.01572],[-2.10176,-0.01572]]},{"p":18.0,"d":[[0.12766,0.02329],[0.86371,0.05792],[0.86599,0.97403],[0.12513,1.01019]],"e":[[1.43713,-0.23332],[1.44709,1.31176]],"s":[[-2.32424,-0.29568],[1.02449,-0.29568],[1.02532,-0.06436],[-2.32874,-0.06436]]},{"p":19.0,"d":[[0.0872,-0.02127],[0.88229,0.01924],[0.88409,1.00416],[0.08509,1.04594]],"e":[[1.54689,-0.33896],[1.5557,1.41139]],"s":[[-2.56933,-0.36728],[1.05833,-0.36728],[1.059,-0.11647],[-2.57303,-0.11647]]},{"p":20.0,"d":[[0.04512,-0.06882],[0.90372,-0.02148],[0.90501,1.03697],[0.04353,1.08527]],"e":[[1.68112,-0.46428],[1.68827,1.53134]],"s":[[-2.83322,-0.44421],[1.09672,-0.44421],[1.09721,-0.17225],[-2.83597,-0.17225]]},{"p":21.0,"d":[[0.00134,-0.11949],[0.92819,-0.06423],[0.92896,1.07274],[0.00036,1.12859]],"e":[[1.84711,-0.61501],[1.852,1.67781]],"s":[[-3.11721,-0.52673],[1.14003,-0.52673],[1.14033,-0.23185],[-3.1189,-0.23185]]},{"p":22.0,"d":[[-0.04408,-0.17327],[0.95596,-0.10889],[0.95625,1.11184],[-0.04447,1.17646]],"e":[[2.05535,-0.79917],[2.0575,1.85993]],"s":[[-3.42234,-0.61497],[1.18873,-0.61497],[1.18884,-0.29535],[-3.42299,-0.29535]]},{"p":23.0,"d":[[-0.09074,-0.22984],[0.98755,-0.15499],[0.98755,1.15499],[-0.09074,1.22984]],"e":[[2.32179,-1.02797],[2.32179,2.09217]],"s":[[-3.74868,-0.70861],[1.24352,-0.70861],[1.24352,-0.36242],[-3.74868,-0.36242]]}],"toptall":{"pc":[[-0.35501,0.2698],[0.72401,0.2698],[0.7384,0.66758],[-0.40996,0.66758]],"ph":[[0.3316,0.34168],[0.71118,0.34011],[0.70859,0.84038],[0.29407,0.8347]]}},TPL={"clean":[{"id":"letter","nm":"편지","ln":"둥근 창 속 사진과 편지 같은 글","w":{"x":80,"y":93.39,"w":640.09,"h":243,"fs":168,"ls":-5.04,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"start"},"n":{"x":16,"y":12,"w":281.3,"h":107,"fs":73.83,"ls":-2.22,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"start"}},{"id":"tidy","nm":"값 간판","ln":"환한 색 띠에 크고 굵은 이름","n":{"x":16,"y":55.77,"w":305.55,"h":87,"fs":86.89,"ls":-2.61,"fw":"900","ff":"bold","c":"rgb(21, 25, 43)","al":"start"},"w":{"x":80,"y":142.16,"w":529.2,"h":151,"fs":150.49,"ls":-4.51,"fw":"900","ff":"bold","c":"rgb(21, 25, 43)","al":"start"}},{"id":"house","nm":"빈집 한 채","ln":"먼지를 닦으면 가게 이름이 드러나요"},{"id":"poster","nm":"포스터","ln":"사진 한 장이 화면을 가득 채워요","n":{"x":16,"y":11,"w":305.7,"h":121,"fs":83.3,"ls":-5,"fw":"700","ff":"serif","c":"rgb(242, 236, 225)","al":"start"}},{"id":"sign","nm":"밤샘 간판","ln":"밤에도 보이는 간판에 전화번호를 크게","n":{"x":16,"y":26,"w":270.09,"h":76,"fs":75.73,"ls":-1.51,"fw":"900","ff":"bold","c":"rgb(242, 236, 225)","al":"start"}},{"id":"essay","nm":"사설","ln":"신문처럼 또박또박 읽혀요","n":{"x":16,"y":43.77,"w":314.03,"h":121,"fs":83.3,"ls":-3.33,"fw":"700","ff":"serif","c":"rgb(21, 25, 43)","al":"start"}}],"hair":[{"id":"letter","nm":"편지","ln":"둥근 창 속 사진과 편지 같은 글","w":{"x":80,"y":99.39,"w":650.53,"h":201,"fs":138.71,"ls":-4.16,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"start"},"n":{"x":16,"y":15,"w":280.83,"h":86,"fs":59.88,"ls":-1.8,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"start"}},{"id":"tidy","nm":"값 간판","ln":"환한 색 띠에 크고 굵은 이름","w":{"x":80,"y":142.16,"w":526.45,"h":122,"fs":122.05,"ls":-3.66,"fw":"900","ff":"bold","c":"rgb(21, 25, 43)","al":"start"},"n":{"x":16,"y":55.77,"w":304.02,"h":71,"fs":70.47,"ls":-2.11,"fw":"900","ff":"bold","c":"rgb(21, 25, 43)","al":"start"}},{"id":"mirror","nm":"거울 앞","ln":"김 서린 거울에 쓴 이름이 맑아지며 열려요"},{"id":"lookbook","nm":"룩북","ln":"세로 사진이 화보처럼 넘어가요","n":{"x":41.56,"y":15,"w":306.88,"h":94,"fs":64.49,"ls":-1.29,"fw":"700","ff":"serif","c":"rgb(21, 25, 43)","al":"center"}},{"id":"draft","nm":"도면","ln":"모눈 위에 크고 곧은 글씨","n":{"x":16,"y":18,"w":317.06,"h":85,"fs":70.47,"ls":-3.52,"fw":"900","ff":"Pretendard Variable","c":"rgb(21, 25, 43)","al":"start"}},{"id":"essay","nm":"사설","ln":"신문처럼 또박또박 읽혀요","n":{"x":16,"y":47.77,"w":313.42,"h":97,"fs":67.56,"ls":-2.7,"fw":"700","ff":"serif","c":"rgb(21, 25, 43)","al":"start"}}],"bistro":[{"id":"sign","nm":"밤샘 간판","ln":"밤에도 보이는 간판에 전화번호를 크게","n":{"x":16,"y":26,"w":269.34,"h":76,"fs":75.73,"ls":-1.51,"fw":"900","ff":"bold","c":"rgb(242, 236, 225)","al":"start"},"w":{"x":80,"y":118.39,"w":398.39,"h":112,"fs":112,"ls":-2.24,"fw":"900","ff":"bold","c":"rgb(242, 236, 225)","al":"start"}},{"id":"poster","nm":"포스터","ln":"사진 한 장이 화면을 가득 채워요","w":{"x":80,"y":106.39,"w":382.89,"h":151,"fs":104.33,"ls":-6.26,"fw":"700","ff":"serif","c":"rgb(242, 236, 225)","al":"start"},"n":{"x":16,"y":11,"w":305.7,"h":121,"fs":83.3,"ls":-5,"fw":"700","ff":"serif","c":"rgb(242, 236, 225)","al":"start"}},{"id":"door","nm":"불 켜진 창호문","ln":"이름을 쓴 한지 문이 좌우로 열려요"},{"id":"lookbook","nm":"룩북","ln":"세로 사진이 화보처럼 넘어가요","n":{"x":41.16,"y":13,"w":307.67,"h":115,"fs":79.51,"ls":-1.59,"fw":"700","ff":"serif","c":"rgb(21, 25, 43)","al":"center"}},{"id":"shelf","nm":"진열대","ln":"차양 아래 진열대에 놓인 느낌","n":{"x":55.8,"y":91.77,"w":278.41,"h":104,"fs":71.94,"ls":-1.44,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"center"}},{"id":"essay","nm":"사설","ln":"신문처럼 또박또박 읽혀요","n":{"x":16,"y":43.77,"w":314.03,"h":121,"fs":83.3,"ls":-3.33,"fw":"700","ff":"serif","c":"rgb(21, 25, 43)","al":"start"}}],"flower":[{"id":"note","nm":"공책","ln":"공책에 붙인 사진과 손글씨","w":{"x":80,"y":114.39,"w":527.75,"h":146,"fs":146.6,"ls":-2.93,"fw":"700","ff":"BN Page 5","c":"rgb(21, 25, 43)","al":"start"},"n":{"x":52,"y":26,"w":258.98,"h":72,"fs":71.94,"ls":-1.44,"fw":"700","ff":"BN Page 5","c":"rgb(21, 25, 43)","al":"start"}},{"id":"letter","nm":"편지","ln":"둥근 창 속 사진과 편지 같은 글","n":{"x":16,"y":12,"w":284.98,"h":107,"fs":73.83,"ls":-2.22,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"start"},"w":{"x":80,"y":93.39,"w":648.48,"h":243,"fs":168,"ls":-5.04,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"start"}},{"id":"bloom","nm":"꽃 사이의 이름","ln":"꽃이 피어나며 가게 이름을 감싸요"},{"id":"poster","nm":"포스터","ln":"사진 한 장이 화면을 가득 채워요","n":{"x":16,"y":11,"w":309.03,"h":121,"fs":83.3,"ls":-5,"fw":"700","ff":"serif","c":"rgb(242, 236, 225)","al":"start"}},{"id":"lookbook","nm":"룩북","ln":"세로 사진이 화보처럼 넘어가요","n":{"x":39.58,"y":13,"w":310.84,"h":115,"fs":79.51,"ls":-1.59,"fw":"700","ff":"serif","c":"rgb(21, 25, 43)","al":"center"}},{"id":"shelf","nm":"진열대","ln":"차양 아래 진열대에 놓인 느낌","n":{"x":54.36,"y":91.77,"w":281.28,"h":104,"fs":71.94,"ls":-1.44,"fw":"800","ff":"round","c":"rgb(21, 25, 43)","al":"center"}}]},WAGES={"2027":10700};
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const HTML = document.documentElement, ART = new URL('front/', document.currentScript.src).href, SITE = new URL('../../', ART).href;
const STILL = matchMedia('(prefers-reduced-motion:reduce)').matches, TOUCH = matchMedia('(hover:none) and (pointer:coarse)').matches;
const TR = { clean: ['청소', '해솔 청소', 'clean', 'house'], hair: ['미용실', '해솔 미용실', 'beauty', 'mirror'], bistro: ['음식점', '해솔 식당', 'food', 'door'], flower: ['꽃집', '해솔 꽃집', 'store', 'bloom'] };
const TS = Object.keys(TR);
const get = (k) => { try { return sessionStorage[`bn-${k}`] || ''; } catch { return ''; } }, put = (k, v) => { try { sessionStorage[`bn-${k}`] = v; } catch { /* 저장을 막아 둔 브라우저 */ } };
if (!window.CSS?.supports?.('height:1svh')) { for (const e of $$('style')) e.textContent = e.textContent.replace(/svh/g, 'vh'); for (const e of $$('[style*=svh]')) e.setAttribute('style', e.getAttribute('style').replace(/svh/g, 'vh'));
  for (const l of $$('link[rel=stylesheet][href*="assets/"]:not([href*=fonts])')) fetch(l.href).then((r) => r.text()).then((t) => { const e = document.createElement('style'); e.textContent = t.replace(/svh/g, 'vh').replaceAll('url(../', `url(${SITE}`); l.replaceWith(e); dispatchEvent(new Event('resize')); }).catch(() => 0); }
const IN = document.body.dataset.in, Q0 = new URLSearchParams(IN ?? location.search);
if (IN && get('in') !== IN) { put('in', IN); if (Q0.get('name')) put('typed', Q0.get('name')); put('look', Q0.get('look') || ''); }
const K0 = /^[a-z]+$/.test(Q0.get('kind') || '') ? Q0.get('kind') : '', T0 = TS.find((t) => TR[t][2] === K0);
let other = T0 ? '' : K0, typed = get('typed') || (Q0.get('name') || '').trim().slice(0, 40), trade = T0 || (TR[get('trade')] ? get('trade') : 'clean'), shop = typed || TR[trade][1], look = get('look');
const dusk = (t = trade) => `${t}-dusk`, day = (t = trade) => `${t}-day`, dawn = (t = trade) => `${t}-dawn`;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mixv = (a, b, t) => a + (b - a) * t, io = (t) => t * t * (3 - 2 * t), seg = (v, a, b) => cl((v - a) / (b - a));
const won = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`;
const sty = (e, o) => { const c = e._c || (e._c = {}); for (const k in o) if (c[k] !== o[k]) { c[k] = o[k]; if (k[0] === '-') e.style.setProperty(k, o[k]); else e.style[k] = o[k]; } };
const nb = (t) => t.replace(/ (\S{1,5})$/, '\u00a0$1');
const ready = (i) => (i.decode ? i.decode() : new Promise((r, x) => { i.onload = r; i.onerror = x; })).catch(() => 0);
const SIGN = { wide: [46.349, 30.151, 38.133, 8.168], tall: [10.114, 41.141, 81.506, 5.59] };
const nameSign = (e, s) => { e.textContent = s; const p = e.closest('.sign'); if (p) p.style.setProperty('--n', Math.max(5, [...s].length + 1)); };
const signBox = (k, flip) => `left:${flip ? 100 - SIGN[k][0] - SIGN[k][2] : SIGN[k][0]}%;top:${SIGN[k][1]}%;width:${SIGN[k][2]}%;height:${SIGN[k][3]}%`;
const SHARP = matchMedia('(-webkit-min-device-pixel-ratio:1.5) and (min-width:1100px)'), FOLD = matchMedia('(min-width:761px) and (max-aspect-ratio:1/1)');
const sharp = (n) => ((SHARP.matches && /^(wide-clean-|top-wide-(day|clean)$)/.test(n)) || (FOLD.matches && /^wide-clean-/.test(n)) ? `${n}-2` : n);
const LIT = new Set();
const light = (box, h, on = !h.endsWith('off')) => {
  if (!LIT.has(box)) { LIT.add(box); SOON.observe(box); }
  box.classList.toggle('lit', on); box.dataset.h = h; box._on = on;
  if (!box._near) return;
  for (const p of $$('.pic', box)) {
    if (!p.offsetWidth) continue;
    let i = $(`img[data-h="${h}"]`, p);
    if (!i) { i = new Image(); i.alt = ''; i.dataset.h = h; i.decoding = 'async'; i.src = `${ART}${sharp(`${p.dataset.k}-${h}`)}.webp`; $('.sign', p).before(i); }
    const show = () => { if (box.dataset.h !== h) return; for (const x of $$('img', p)) { const y = x === i; x.classList.toggle('new', y && !x.classList.contains('on') && (box._new || h.endsWith('dusk'))); x.classList.toggle('on', y); } };
    if (i.complete && i.naturalWidth) show(); else ready(i).then(show);
  }
};
const near = (box) => { box._near = true; light(box, box.dataset.h, box._on); };
const SOON = new IntersectionObserver((L) => { for (const e of L) if (e.isIntersecting && !e.target._near) near(e.target); }, { rootMargin: '120% 0px' });
addEventListener('resize', () => { for (const b of LIT) if (b._near) light(b, b.dataset.h, b._on); });
const say = (n) => dispatchEvent(new Event(n));
const unsure = () => typed && !look && !other && !K0 && !get('hand') && !TELL.some(([, w]) => w.test(typed));
const makeHref = (l) => { if (!l && unsure()) return `${SITE}my/start`; const to = l || look || (other ? '' : TR[trade][3]); return `${SITE}my/start?kind=${to ? TR[trade][2] : other}${to ? `&look=${to}` : ''}`; };
const seeHref = (l = look || TR[trade][3]) => `${SITE}pro/_first/?kind=${TR[trade][2]}&look=${l}`;
const links = () => {
  $$('[data-make]').forEach((a) => { a.href = makeHref(); });
  $$('[data-see]').forEach((a) => { a.href = seeHref(); });
  $$('form.ask').forEach((f) => { const { kind, look: l } = f.elements; kind.value = other || TR[trade][2]; l.value = look || TR[trade][3]; kind.disabled = !!unsure(); l.disabled = !!other || !!unsure(); });
};
const setName = (v) => {
  typed = v.trim(); put('typed', typed); shop = typed || TR[trade][1];
  $$('[data-shop]').forEach((x) => nameSign(x, x.dataset.shop ? (x.dataset.shop === trade && typed) || x.dataset.as || TR[x.dataset.shop][1] : shop));
  $$('.ask input[type=text]').forEach((i) => i.setCustomValidity([...typed].length === 1 ? '가게 이름을 두 글자 이상 적어 주세요.' : ''));
  links(); say('named');
};
const setTrade = (t) => {
  if (t !== trade) { look = ''; put('look', ''); }
  trade = t; put('trade', t); document.body.dataset.tr = t;
  $$('[data-t]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === t));
  setName(typed); say('trade');
};
const TELL = [['flower', /꽃|플라워|화원/], ['hair', /미용|헤어|네일|살롱|바버|이발|뷰티/], ['clean', /청소|클린|크린|세탁/], ['bistro', /식당|국수|김밥|분식|국밥|치킨|포차|카페|커피|베이커리/]];
const tell = (v) => { const t = !look && !other && !get('hand') && TELL.find(([, w]) => w.test(v)); if (t && t[0] !== trade) setTrade(t[0]); };
const setLook = (l) => { look = l; other = ''; put('look', l); links(); };
const town = (v) => {
  const e = $('[data-open=town]'), now = new Date(), h = now.getHours() + now.getMinutes() / 60, dark = h < 6.5 || h > 18.2, m = now.getMonth();
  if (!e || !v?.art) return;
  const s = m < 2 || m > 10 ? '-winter' : m < 5 ? '-spring' : m > 7 ? '-autumn' : '', n = SITE + v.art.slice(1) + 't' + s + (dark ? '-20' : '-14');
  const img = new Image(1400, 1260); img.alt = ''; img.loading = 'lazy'; img.sizes = '(min-width:761px) 50vw, 92vw'; img.srcset = `${n}-780.webp 780w, ${n}-1040.webp 1040w`; img.src = `${n}-780.webp`;
  $('.nbp', e).replaceChildren(img); e.classList.toggle('dk', dark);
  if (v.ask) { $('form', e).action = `${SITE}a/new/`; $('.btn', e).textContent = '부탁하기'; $('.lead', e).textContent = '한 번 쓰면 우리 동네 가게가 답해요.'; }
  e.hidden = false; dispatchEvent(new Event('resize'));
  let t = null; try { t = JSON.parse(localStorage.getItem('bn.town')); } catch { /* 저장을 막은 브라우저 */ }
  if (!/^\d{5}$/.test(t?.r)) return;
  const q = new URLSearchParams({ r: t.r, ...(t.dong ? { dong: t.dong } : {}) });
  for (const [k, x] of q) $('form', e).append(Object.assign(document.createElement('input'), { type: 'hidden', name: k, value: x }));
  $('.lk', e).href = `${SITE}find/?${q}`;
  return fetch(`${SITE}api/find/town?${q}`).then((r) => (r.ok ? r.json() : null)).then((d) => { const w = d?.say?.title; if (w?.length) { $('h2', e).replaceChildren(w[0], document.createElement('br'), w[1] ?? ''); $('.lk', e).textContent = `${d.name} 보기`; $('.lead', e).textContent = v.ask ? `한 번 쓰면 ${d.name} 가게가 답해요.` : `${d.name}에서 맡길 곳을 바로 찾아요.`; } }).catch(() => 0);
};
const plan = () => fetch(`${SITE}api/billing/plans`).then((r) => (r.ok ? r.json() : null)).then((v) => {
  const d = v?.data ?? v;
  if (d?.work) { $$('[data-open=work]').forEach((e) => { e.hidden = false; }); $$('.ok li[data-when=work]').forEach((e) => { $('.ok ul').append(e); }); }
  if (d?.town) town(d.town);
  const p = d?.open && d.plans?.find((x) => String(x.id).startsWith('homepage.') && x.ready), free = d?.open && d.free?.page ? d.free.open ?? [] : null;
  if (!p && !free) return;
  const on = { plan: 1, booking: d.booking ? 1 : 0 };
  HTML.classList.add('open'); put('open', '1');
  $$('[data-soon]').forEach((e) => { if (on[e.dataset.soon]) e.hidden = true; });
  const list = $$('.ok ul');
  $$('.ok li[data-when]').forEach((e) => { if (on[e.dataset.when]) list[0].append(e); });
  $$('[data-plan]').forEach((e) => { e.textContent = free ? `홈페이지를 열고 ${d.booking && free.includes('booking') ? '예약을' : '문의를'} 받는 데까지 무료예요.` : p.trialDays ? `처음 ${p.trialDays}일은 무료예요. 저절로 결제되지 않고, 계속 쓸 때만 요금제를 결제해요.` : '만들고 고치고 미리 보기까지 무료예요. 손님에게 여는 것은 요금제를 고른 뒤예요.'; });
}).catch(() => 0);
let ruler = null;
const bigText = () => {
  const h = $$('h1').find((x) => x.getClientRects().length); if (!h) return;
  if (!ruler) { ruler = document.createElement('i'); ruler.className = 'r8'; document.body.append(ruler); }
  const r = document.createRange(); r.selectNodeContents(h);
  const l = r.getClientRects()[0];
  if (l) HTML.classList.toggle('big', l.height > ruler.offsetWidth * 1.8 * (document.body.dataset.big || 1) || HTML.clientWidth < 300);
};
const start = () => {
  const inputs = $$('.ask input[type=text]');
  inputs.forEach((i) => { i.value = typed; i.addEventListener('input', () => { setName(i.value); tell(i.value); inputs.forEach((o) => { if (o !== i) o.value = i.value; }); }); });
  let mine = -1e4;
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[data-make]') && inputs[0]?.validationMessage) {
      const far = (i) => Math.abs(i.getBoundingClientRect().top - innerHeight / 2);
      e.preventDefault(); inputs.filter((i) => i.offsetWidth).sort((a, b) => far(a) - far(b))[0].reportValidity(); return;
    }
    const s = typed && !e.defaultPrevented && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) && e.target.closest('a[data-see]');
    if (s) { e.preventDefault(); const u = new URL(s.href), f = document.createElement('form'); f.method = 'post'; f.action = u.pathname; f.hidden = true; for (const [k, v] of [...u.searchParams, ['name', typed]]) { const i = document.createElement('input'); i.name = k; i.value = v; f.append(i); } document.body.append(f); f.submit(); f.remove(); return; }
    const b = e.target.closest('[data-t]'), a = e.target.closest('a[href^="#"]'); if (b) { other = ''; put('hand', '1'); if (K0) { Q0.delete('kind'); history.replaceState(history.state, '', `${location.pathname}?${Q0}${location.hash}`.replace(/\?(?=#|$)/, '')); } setTrade(b.dataset.t); }
    if (a && !STILL) { HTML.style.scrollBehavior = 'smooth'; setTimeout(() => { HTML.style.scrollBehavior = ''; }, 1200); }
    if (a) { mine = performance.now(); history.replaceState({ ...history.state, y: scrollY }, ''); }
  });
  addEventListener('popstate', (e) => {
    if (performance.now() - mine < 400) return;
    const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), y = e.state?.y ?? (t ? t.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(t).scrollMarginTop) || 0) : null);
    if (y == null) return;
    HTML.style.scrollBehavior = 'auto'; const go = () => scrollTo({ top: y, behavior: 'instant' });
    go(); requestAnimationFrame(() => { go(); setTimeout(() => { go(); HTML.style.scrollBehavior = ''; }, 60); });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { const t = get('trade'); if (TR[t]) setTrade(t); setName(get('typed')); inputs.forEach((i) => { i.value = typed; }); } });
  bigText(); new ResizeObserver(bigText).observe($('h1')); addEventListener('resize', bigText);
  setTrade(trade);
};
let Scene;{
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},ALL=(q,r)=>[...r.querySelectorAll(q)];
const U=n=>ART+'sc/'+n+'.webp',PH=n=>ART+'ph/'+n+'.webp';
const pic=u=>pic[u]??=new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>r(i);i.src=u});
const FIRST=["헤어미용실살롱머리컷트네일뷰티샵스타디자인바버숍룸원장박김이최정강조윤임한오서신권황안송전홍유고문양손배백허남심노하곽성차주우구민진나지엄채천방공현함변염여추도소석선설마길연위표명기반왕금옥육맹제모탁국은해솔결담봄꽃달별빛향온새로그아라다가비앤더에수경희영숙혜순점동본","각군꽹념덛땠렛멀뱉뺀셌쌩얽윷죡쭸츰큽팃핫흣"],part=c=>c<'가'||c>'힣'||FIRST[0].includes(c)?0:[...FIRST[1]].findLastIndex(s=>s<=c)+1,got=new Set,penFor=s=>Promise.all([...new Set([...s].map(part))].map(i=>{const r=[...new Set([...s].filter(c=>part(c)==i))].map(c=>'U+'+c.codePointAt().toString(16)).join();if(got.has(i+r))return 0;got.add(i+r);const f=new FontFace('PEN',`url(${ART}pen/${i}.woff2)`,{unicodeRange:r});document.fonts.add(f);return f.load().catch(()=>0)}));
const font=(s,k)=>Promise.all([k=='hair'?penFor(s||'가'):0,document.fonts.load('700 100px SC',s||'가').catch(()=>0)]);
const two=s=>{s=(s||'').trim().slice(0,40);if(s.length<4)return[s];if(s.includes(' ')){const w=s.split(/\s+/);let b=[s],best=99;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),d=Math.abs(a.length-c.length);if(d<best){best=d;b=[a,c]}}return b}return s.length>5?[s.slice(0,Math.ceil(s.length/2)),s.slice(Math.ceil(s.length/2))]:[s]};
const fill=(e,s,W,H)=>{const L=two(s),t=(fill.c??=cv(1,1).getContext('2d'));t.font='700 100px SC';let f=H/(L.length>1?2.3:1.5);for(const l of L)if(l)f=Math.min(f,W/(t.measureText(l).width-l.length*5)*100);e.replaceChildren(...L.map(l=>{const x=document.createElement('span');x.textContent=l;return x}));e.style.fontSize=f+'px'};
const at=(e,x,y,w,h,more='')=>{e.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;${more}`};
const pen=(t,s,D)=>{if(!s)return;const L=two(s),n=L.length,W=D*(n>1?.72:.8);t.font='100px PEN';t.letterSpacing='7px';const M=L.map(l=>{const m=t.measureText(l);return{l,w:m.width-7,a:m.actualBoundingBoxAscent,d:m.actualBoundingBoxDescent}}),H=M.reduce((v,m)=>v+m.a+m.d,0)+(n-1)*9;let k=D*(n>1?.62:.46)/H;for(const m of M)k=Math.min(k,W/m.w);const fs=k*100;t.save();t.translate(D/2,D*.49);t.rotate(-.035);t.font=`${fs}px PEN`;t.letterSpacing=fs*.07+'px';t.textAlign='center';t.lineJoin=t.lineCap='round';t.lineWidth=fs*.01;t.fillStyle=t.strokeStyle='#fff';
  let y=-H*k/2;for(const m of M){y+=m.a*k;t.strokeText(m.l,fs*.035,y);t.fillText(m.l,fs*.035,y);y+=(m.d+9)*k}t.restore()};
const drips=(t,D,s,N=4)=>{/* 물방울은 세로획의 끝에서만(가로획 아래로 흐르면 '미'가 '뮈'로 읽혀요). 진짜 쪽의 셈과 같아요: platform-worker pages/show/mirror/client/ends.js */const d=t.getImageData(0,0,D,D).data,ink=(x,y)=>d[(y*D+x)*4+3]>=200;let r=[...s].reduce((a,c)=>a*31+c.charCodeAt()|0,7)>>>0;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,C=[],g=Math.max(1,Math.round(D*.006)),x0=Math.round(D*.1),near=Math.round(D*.09/g),Y=[],W=[];for(let x=x0;x<D*.9;x+=g){let y=D-1,u,a=0,b=-1;while(y>0&&!ink(x,y))y--;for(u=y;u>0&&ink(x,u);)u--;if(y-u>D*.06){const v=Math.round(y-D*.03),n=Math.round(D*.04);for(a=x-n;!ink(a,v);)a++;for(b=x+n;!ink(b,v);)b--}Y.push(y);W.push(b-a+1)}for(let i=0;i<Y.length;i++){const y=Y[i];if(y<D*.4||y<Math.max(...Y.slice(Math.max(0,i-near),i+near+1)))continue;let a=i,b=i;while(Y[a-1]>y-D*.012)a--;while(Y[b+1]>y-D*.012)b++;const m=a+b>>1;if((b-a)*g<D*.04&&W[m]>0&&W[m]<D*.04)C.push([x0+m*g,Y[m]]);i=b}for(let i=0;i<N&&C.length;i++){const [x,y]=C.splice(Math.floor(rnd()*C.length),1)[0],l=D*(.03+rnd()*.08),w=D*(.0035+rnd()*.003);t.fillStyle='#fff';t.beginPath();t.moveTo(x-w*1.4,y-w*3);t.quadraticCurveTo(x-w*.7,y+l*.3,x-w*.6,y+l);t.arc(x,y+l,w*1.25,Math.PI,0,true);t.quadraticCurveTo(x+w*.7,y+l*.3,x+w*1.4,y-w*3);t.fill()}};
const CSS=`:host{display:block;position:relative;overflow:hidden}*{box-sizing:border-box;margin:0}
.in{position:absolute;left:0;top:0;overflow:hidden;isolation:isolate;container-type:size;font-style:normal;font-weight:400;font-family:'Pretendard Variable',system-ui,sans-serif;letter-spacing:-.02em;color:#fff;-webkit-font-smoothing:antialiased;word-break:keep-all;text-align:left;line-height:1.2}
.pl{position:absolute;left:0;top:0;transform-origin:0 0;z-index:2}.pl>img,.cam>img{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none}img{max-width:none}
.top{position:absolute;z-index:6;inset:0 0 auto;display:flex;justify-content:space-between;align-items:center;height:64px;padding:0 24px;font-weight:650;font-size:16px}.top b{opacity:0;transition:opacity .8s}.in:is([data-s="2"],[data-s="3"],.bistro[data-s="1"]) .top b{opacity:1}.top a{color:inherit;text-decoration:none;min-height:48px;display:flex;align-items:center;font-variant-numeric:tabular-nums}
.tx{position:absolute;z-index:5;left:24px;right:24px;top:76px;text-align:center;opacity:0;transform:translateY(14px);transition:opacity .5s,transform .9s cubic-bezier(.2,.7,.2,1);pointer-events:none}.tx.on{opacity:1;transform:none;transition-delay:.35s}.tx h2{font:700 27px/1.36 SC,serif;letter-spacing:-.04em}.tx p{margin-top:8px;font-size:16px;font-weight:550;opacity:.92}
.bar{position:absolute;z-index:6;left:0;right:0;bottom:0;display:flex;align-items:center;gap:16px;padding:12px 12px 12px 24px;background:var(--b1);color:var(--b2)}.bar div{flex:1;font-weight:700;font-size:17px;font-variant-numeric:tabular-nums}.bar small{display:block;font-size:14px;font-weight:550;color:var(--b3)}.bar a{flex:none;display:grid;place-items:center;min-height:54px;padding:0 24px;border-radius:27px;background:var(--b4);color:#fff;font-weight:700;font-size:16px;text-decoration:none}
.nobar .bar{display:none}
@container (min-aspect-ratio:142/100){.top{height:88px;padding:0 5cqw;font-size:17px}.tx{left:5cqw;right:auto;width:33cqw;top:50%;text-align:left;transform:translateY(-34%)}.tx.on{transform:translateY(-50%)}.tx h2{font-size:clamp(20px,3.4cqw,58px);line-height:1.28}.tx p{margin-top:clamp(6px,1.25cqw,18px);font-size:clamp(14px,1.6cqw,19px)}.bar{left:5cqw;right:auto;bottom:40px;padding:0;background:none;color:#fff;gap:26px}.bar small{color:rgba(255,255,255,.86);font-size:15px}.bar div{font-size:20px}.bar a{background:#fff6e8;color:#2b1b17;min-height:60px;padding:0 30px;border-radius:30px;order:-1}}
@container (min-width:600px) and (min-aspect-ratio:4/5) and (max-aspect-ratio:1419/1000){.tx{top:58px}.tx h2{font-size:clamp(27px,3.3cqw,40px)}.tx h2 br{display:none}.tx p{margin-top:2px}}
.w{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 100px/1.08 SC,serif;letter-spacing:-.05em;color:#fff3dd;white-space:nowrap}
.hair{background:#2a1a17;--b1:#fbf4ee;--b2:#2b1b17;--b3:#7b625a;--b4:#2b1b17}.mr{position:absolute;border-radius:50%;overflow:hidden;contain:strict}.mr>*{position:absolute;inset:0;width:100%;height:100%;border-radius:50%}
.fog{transition:opacity 2.4s cubic-bezier(.45,0,.4,1),transform 2.6s cubic-bezier(.3,0,.3,1);will-change:opacity,transform}.in:not([data-s="0"]) .fog{opacity:0;transform:scale(1.07)}.etch{opacity:0;transition:opacity 1.4s .5s}.in[data-s="1"] .etch{opacity:1}.in:is([data-s="2"],[data-s="3"]) .etch{transition:opacity .5s}
.mr .ph{overflow:hidden;opacity:0;transition:opacity 1.3s;will-change:opacity}.mr .ph img{width:100%;height:100%;object-fit:cover;transform:scale(1.16);transition:transform 3.6s cubic-bezier(.2,.6,.2,1);will-change:transform}.mr .ph::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(closest-side,rgba(40,16,8,0) 74%,rgba(40,16,8,.34))}.mr .ph.on{opacity:1}.mr .ph.on img{transform:scale(1.02)}.ph .w{display:none}.np .ph img,.np .mr .ph::after{display:none}.np .ph .w{display:flex;inset:0;text-shadow:0 2px 14px rgba(40,18,8,.6)}
.bistro{background:#150d08;--b1:#fbf3e6;--b2:#2a170d;--b3:#7d6452;--b4:#7a2019}.bk{position:absolute;inset:0;z-index:0}.bk .ph{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity 1.3s;will-change:opacity}.bk img{width:100%;height:100%;object-fit:cover;transform:scale(1.14);transition:transform 4s cubic-bezier(.2,.6,.2,1);will-change:transform}@container (max-aspect-ratio:4/5){.bk .ph:not(:first-child) img{position:absolute;top:20%;height:70%;-webkit-mask-image:linear-gradient(transparent,#000 16%,#000 86%,transparent);mask-image:linear-gradient(transparent,#000 16%,#000 86%,transparent)}}.bk .on{opacity:1}.bk .on img{transform:none}
.dim,.sh{position:absolute;inset:0;z-index:1;pointer-events:none;transition:opacity 1.8s}.dim{background:linear-gradient(rgba(20,9,4,.35),rgba(20,9,4,.62))}.sh{opacity:0;background:linear-gradient(rgba(16,8,4,.84),rgba(16,8,4,.5) 22%,rgba(16,8,4,0) 40%)}.in:not([data-s="0"]) .dim{opacity:0}.in:not([data-s="0"]) .sh{opacity:1}
.cam{position:absolute;inset:0;transform-origin:var(--ox) 46%;transition:transform 2.6s cubic-bezier(.5,0,.25,1),opacity .9s 1.1s,visibility 0s 2.6s;will-change:transform,opacity}.in:not([data-s="0"]) .cam{transform:scale(1.75);opacity:0;visibility:hidden}.in[data-s="0"] .cam{transition:transform 2.2s cubic-bezier(.3,0,.2,1),opacity .7s,visibility 0s}
.cam canvas{position:absolute;transition:transform 2s cubic-bezier(.45,0,.2,1);will-change:transform}.in:not([data-s="0"]) .cam canvas{transform:translateX(calc(var(--d)*1px))}.bistro[data-s="1"] .tx.on{transition-delay:1.35s}.bistro[data-s="0"] .tx.on{transition-delay:.9s}
.bistro .tx{text-shadow:0 1px 14px rgba(10,4,0,.5)}.tx.f{top:auto;bottom:118px}@container (max-aspect-ratio:4/5){.in[data-s="0"] .tx.f{isolation:isolate}.in[data-s="0"] .tx.f::before{content:"";position:absolute;inset:-44px -40cqw -60px;z-index:-1;background:linear-gradient(rgba(14,6,2,0),rgba(14,6,2,.8) 46%)}}.mat{display:none}.np .bk{display:none}.np .mat{display:block;position:absolute;left:0;top:0;transform-origin:0 0;z-index:0}.mat img{position:absolute;inset:0;width:100%;height:100%}.mat .w{color:#33200f;opacity:0;transition:opacity 1s;mix-blend-mode:multiply}.mat .w.on{opacity:.94}
@container (min-aspect-ratio:142/100){.dim{background:rgba(20,9,4,.46)}.sh{background:linear-gradient(90deg,rgba(16,8,4,.9),rgba(16,8,4,.62) 34%,rgba(16,8,4,0) 60%),linear-gradient(0deg,rgba(16,8,4,.7),rgba(16,8,4,0) 26%)}.tx.f{top:auto;bottom:150px;transform:none;width:38cqw}.tx.f h2{font-size:clamp(20px,3.2cqw,50px)}}
@container (min-aspect-ratio:4/5) and (max-aspect-ratio:1419/1000){.tx.f{bottom:98px;top:auto}}
.flower{background:#1b332a;--b1:#fbf5ea;--b2:#1a2b23;--b3:#5f6f64;--b4:#1f3b30}.flower .tx{text-shadow:0 1px 14px rgba(4,16,10,.6)}
.fls{display:contents}.fl{position:absolute;transform:rotate(calc(var(--r) - 16deg)) scale(var(--k));transition:transform 2.3s cubic-bezier(.22,.9,.28,1.04) var(--t);will-change:transform}.in:not([data-s="0"]) .fl{transform:rotate(var(--r))}.in:is([data-s="2"],[data-s="3"]) .fl{transform:translate(var(--ox),var(--oy)) rotate(calc(var(--r) + 3deg));transition-delay:0s}
.wd{z-index:2;text-shadow:0 3px 3px rgba(4,16,10,.4),0 14px 34px rgba(4,16,10,.5);transition:opacity .9s,transform 2.2s cubic-bezier(.3,0,.2,1)}.in[data-s="0"] .wd{transform:translateY(-3%) scale(1.04)}.in:is([data-s="2"],[data-s="3"]) .wd{opacity:0;transform:scale(1.12)}
.ov{position:absolute;z-index:3;border-radius:50%;overflow:hidden;opacity:0;transform:scale(.93);transition:opacity 1.1s,transform 1.8s cubic-bezier(.2,.7,.2,1);box-shadow:0 20px 50px rgba(4,16,10,.5);will-change:opacity,transform}.ov.on{opacity:1;transform:none}.ov img{width:100%;height:100%;object-fit:cover}.np .ov{overflow:visible;box-shadow:none}
/* 옆으로 누인 휴대폰 */@container (min-aspect-ratio:142/100) and (max-height:520px){.top{height:52px;font-size:15px}.bar{bottom:16px;gap:16px}.bar div{font-size:15px}.bar small{font-size:13px}.bar a{min-height:48px;padding:0 20px;font-size:15px}.tx{top:46%}.tx.f{bottom:84px}}
/* 키 작은 휴대폰 */@container (max-width:600px) and (max-height:740px) and (max-aspect-ratio:4/5){.top{height:58px}.tx{top:56px}.tx h2{font-size:22px}.tx p{font-size:14.5px;margin-top:4px}.tx.f{top:auto;bottom:86px}.tx.f h2{font-size:19px}.tx.f p{display:none}}
.pr{position:absolute;visibility:hidden;font-size:16px;line-height:1}.big .tx h2{font-size:15px}.big .tx p{font-size:9.5px;margin-top:4px}.big .top{font-size:9.5px;height:60px}.big .top b{max-width:38cqw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.big .tx{top:62px}.big .tx.f{top:auto;bottom:104px}.big .bar{padding-left:16px}.big .bar small{display:none}.big .bar div{font-size:9.5px}.big .bar a{font-size:9.5px;padding:0 16px}
@container (min-aspect-ratio:142/100){.big .tx{top:50%}.big .tx.f{top:auto;bottom:150px}.big .tx h2{font-size:clamp(20px,2.1cqw,36px)}.big .tx p,.big .bar div,.big .bar a,.big .top{font-size:12px}}
.lite *{will-change:auto!important}@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important;transition-delay:0s!important;animation:none!important}}`;
const SIZE={tall:[780,1730],wide:[1600,1000],fold:[1240,1048]},PLATE={"mirtall":{"w":780,"h":1730,"cx":0.5,"cy":0.44983,"r":0.46617},"mirwide":{"w":1600,"h":1000,"cx":0.63943,"cy":0.43865,"r":0.21611},"mirfold":{"w":1240,"h":1048,"cx":0.5,"cy":0.4925,"r":0.23131},"hantall":{"w":780,"h":1730,"x":[12.0,390.0,768.0],"y0":292.9,"y1":1175.6,"t0":430.2,"t1":922.2,"cx":390.0},"hanwide":{"w":1600,"h":1000,"x":[717.7,923.4,1129.1,1334.8,1540.6],"y0":226.8,"y1":908.1,"t0":311.1,"t1":763.3,"cx":1129.1},"hanfold":{"w":1240,"h":1048,"x":[179.1,399.6,620.0,840.4,1060.9],"y0":176.7,"y1":797.9,"t0":255.5,"t1":671.0,"cx":620.0}};
const SPOT={
  tall:{name:[390,850,600,520],ph:[390,850,500,660],f:[['b5',390,1190,900,0,0,.72,0],['b6',120,560,520,-28,0,0,.7],['b5',700,600,560,40,0,0,.6],['b3',745,480,400,20,0,0,.9],['b2',40,640,380,-10,0,0,1],['b7',745,1080,480,8,1,0,.45],['b3',45,1060,500,-14,1,0,.3],['b2',610,1370,740,6,1,.62,.1],['b1',200,1350,780,-4,1,.66,0],['b4',420,1560,620,0,1,.7,.05]]},
  wide:{name:[1110,470,700,430],ph:[1110,480,500,620],f:[['b5',1110,700,860,0,0,.6,0],['b6',790,330,440,-30,0,0,.7],['b5',1430,330,560,38,0,0,.6],['b3',1450,240,370,20,0,0,.9],['b2',770,190,340,-10,0,0,1],['b7',1480,560,470,8,1,0,.45],['b3',735,610,430,-14,1,0,.3],['b2',1370,840,660,6,1,.62,.1],['b1',850,850,660,-4,1,.66,0],['b4',1110,980,560,0,1,.7,.05]]},
  fold:{name:[620,500,680,400],ph:[620,500,460,560],f:[['b5',620,740,860,0,0,.6,0],['b6',270,350,460,-38,0,0,.7],['b5',970,350,520,38,0,0,.6],['b3',1010,250,370,20,0,0,.9],['b2',220,260,350,-10,0,0,1],['b7',1070,580,450,8,1,0,.45],['b3',170,600,460,-14,1,0,.3],['b2',900,840,640,6,1,.62,.1],['b1',350,850,660,-4,1,.66,0],['b4',630,960,540,0,1,.7,.05]]}};
const im=(n,a,w)=>`<div class="ph">${/^flower/.test(n)?`<img src="${PH(n)}" alt="${a}" decoding="async">`:''}<b class="w" data-w="${w}"></b></div>`;
const K={
hair:{y:{tall:.22,wide:.5,fold:.2,slim:.25},tel:1,tx:[['얼굴형과 손질 습관을 <br>먼저 묻고 잘라요','광주 봉선동'],['거울 앞에 앉으면 <br>먼저 이야기해요','밤 10시까지, 한 분씩 봐 드려요'],['긴 머리 하이라이트','88,000원부터'],['느슨하게 땋은 머리','드라이와 땋은 머리 30,000원부터']],bar:['여성 커트 22,000원','오늘 영업, 밤 10시까지','날짜와 시간 보기'],
  html:`<img class="bg" alt=""><div class="mr">${im('hair-2','밝은 줄을 가늘게 섞은 긴 머리','하이라이트')}${im('hair-4','뒤로 땋은 머리','땋은 머리')}<canvas class="etch"></canvas><canvas class="fog"></canvas></div>`,
  fit(S,p,j){S.q('.bg').src=U(`mir-${p}-clear`);const d=j.r*2*j.w;S.D=d;at(S.q('.mr'),j.cx*j.w,j.cy*j.h,d,d);for(const e of S.a('.ph .w'))fill(e,e.dataset.w,d*.7,d*.5)},
  async name(S,s,p,j,ok){const [A,B]=await Promise.all([pic(U(`mir-${p}-clear`)),pic(U(`mir-${p}-fog`)),font(s,'hair')]);if(!ok())return;const f=S.q('.fog'),e=S.q('.etch'),D=Math.round(S.D*(S.lite?.6:1)),k=A.naturalWidth/j.w,d0=S.D,x0=(j.cx*j.w-d0/2)*k,y0=(j.cy*j.h-d0/2)*k,w=d0*k,T=cv(D,D),t=T.getContext('2d',{willReadFrequently:true});pen(t,s,D);f.width=f.height=e.width=e.height=D;const g=f.getContext('2d');g.drawImage(B,x0,y0,w,w,0,0,D,D);if(!s)return;drips(t,D,s,S.lite?2:4);
   const E=cv(D,D),q=E.getContext('2d');q.drawImage(A,x0,y0,w,w,0,0,D,D);q.globalCompositeOperation='multiply';q.fillStyle='rgb(150,118,104)';q.fillRect(0,0,D,D);q.globalCompositeOperation='destination-in';q.drawImage(T,0,0);g.save();g.shadowColor='rgba(255,250,244,.75)';g.shadowBlur=D*.012;g.drawImage(T,0,0);g.restore();g.drawImage(E,0,0);
   const M=cv(D,D),u=M.getContext('2d');u.drawImage(T,0,0);u.globalCompositeOperation='source-in';u.fillStyle='#3a1c12';u.fillRect(0,0,D,D);u.globalCompositeOperation='destination-out';u.drawImage(T,D*.003,D*.005);g.globalAlpha=.5;g.drawImage(M,0,0);g.globalAlpha=1;
   const h=e.getContext('2d'),N=cv(D,D),n=N.getContext('2d');pen(n,s,D);n.globalCompositeOperation='source-in';n.fillStyle='#fff4e6';n.fillRect(0,0,D,D);h.shadowColor='rgba(40,18,8,.55)';h.shadowBlur=D*.02;h.drawImage(N,0,0)},
  state(S,i){S.a('.ph').forEach((x,k)=>x.classList.toggle('on',k==i-2))}},
bistro:{y:{tall:0,wide:.12,fold:.1},f:1,tx:[['묵은지로 끓이는 찌개, <br>매일 아침 만드는 반찬','목포시 용해동'],['반찬은 그날 아침에 <br>만든 것만 내요','오전 11시부터 오후 9시까지'],['묵은지 김치찌개','9,000원 · 2년 묵힌 김치를 한 시간 끓여요'],['철판 닭갈비','12,000원 · 양배추를 넉넉히 넣고 철판에 볶아요']],bar:['김치찌개 9,000원','오늘 영업, 오후 9시까지','날짜와 시간 보기'],
  pre:`<div class="bk">${im('table','반찬이 가득한 상','')}${im('dish-1','두부와 파를 올린 김치찌개','')}${im('dish-2','철판에 볶은 제육','')}</div><div class="mat"><img alt=""><b class="w"></b><b class="w" data-w="묵은지 김치찌개"></b><b class="w" data-w="철판 닭갈비"></b></div><i class="dim"></i><i class="sh"></i>`,html:'<div class="cam"><img class="bg" alt=""></div>',
  fit(S,p,j){S.q('.bg').src=U(`han-${p}-door`);const c=S.q('.cam'),n=j.x.length-1,y=j.y0-3,H=j.y1-j.y0+6;c.style.setProperty('--ox',j.cx+'px');for(const e of S.a('.cam canvas'))e.remove();S.box=[y,H];
   S.cv=Array.from({length:n},(_,i)=>{const e=cv(1,1),w=j.x[i+1]-j.x[i],l=i<n/2?-1:1;e.style.cssText=`left:${j.x[i]}px;top:${y}px;width:${w}px;height:${H}px;--d:${l*(l<0?i+1:n-i)*(w+2)}`;c.prepend(e);return e});
   if(S.np){const m=S.q('.mat'),c0={tall:[390,885,480,260],wide:[1069,500,380,270],fold:[620,555,390,280]}[p];m.style.cssText=S.q('.pl').style.cssText;S.q('.mat img').src=U(`nor-${p}-table`);for(const e of S.a('.mat .w')){at(e,...c0);if(e.dataset.w)fill(e,e.dataset.w,c0[2],c0[3]*.9)}}},
  async name(S,s,p,j,ok){const [A]=await Promise.all([pic(U(`han-${p}-leaf`)),font(s)]);if(!ok())return;if(S.np){const e=S.q('.mat .w');fill(e,s,parseFloat(e.style.width),parseFloat(e.style.height)*.9)}
   const k=A.naturalWidth/j.w,z=S.lite?.6:1,[y,H]=S.box,x0=j.x[0],W=j.x[j.x.length-1]-x0,CH=j.t1-j.t0,T=cv(W*k,H*k),t=T.getContext('2d');if(s){t.scale(k,k);t.fillStyle='#2a140b';t.textAlign='center';t.font='700 100px SC';const L=W/CH>1.8&&s.trim().length<6?[s.trim()]:two(s),n=L.length,M=L.map(l=>t.measureText(l));let fs=1e9;for(const m of M)fs=Math.min(fs,W*.84/m.width*100);fs=Math.min(fs,CH*(n>1?.425:.6));t.font=`700 ${fs}px SC`;L.forEach((l,i)=>{const m=t.measureText(l),h=m.actualBoundingBoxAscent-m.actualBoundingBoxDescent;t.fillText(l,W/2,j.t0-y+CH*.455+(i-(n-1)/2)*fs*1.03+h/2)})}
   S.cv.forEach((e,i)=>{const x=j.x[i],w=j.x[i+1]-x;e.width=w*k*z;e.height=H*k*z;const c=e.getContext('2d');c.scale(z,z);c.drawImage(A,x*k,y*k,w*k,H*k,0,0,w*k,H*k);c.globalCompositeOperation='multiply';c.globalAlpha=.94;c.drawImage(T,(x0-x)*k,0)})},
  state(S,i){S.a('.bk .ph').forEach((x,k)=>x.classList.toggle('on',k==Math.max(0,i-1)));S.a('.mat .w').forEach((x,k)=>x.classList.toggle('on',k==i-1))}},
flower:{y:{tall:.3,wide:.5,fold:.5},tx:[['새벽 시장에서 <br>그날 꽃을 골라 와요','전주 효자동'],['누구에게 줄 꽃인지 <br>말씀만 해 주세요','밤 10시까지 열어요'],['꽃다발','30,000원 · 받는 분과 좋아하는 색을 여쭤봐요'],['흰 꽃다발','60,000원 · 결혼식과 인사 자리에 어울려요']],bar:['꽃다발 작은 것 30,000원','오늘 영업, 밤 10시까지','날짜와 시간 보기'],
  html:`<img class="bg" alt=""><div class="fls"></div><b class="w wd"></b>${im('flower-1','분홍 장미를 가운데 둔 꽃다발','꽃다발')}${im('flower-2','흰 장미를 크게 가운데 둔 꽃다발','흰 꽃다발')}`.replaceAll('"ph"','"ph ov"'),
  fit(S,p){S.q('.bg').src=U('flo-wall-'+p);const j=SPOT[p],[px,py,pw,ph]=j.ph;S.q('.fls').replaceChildren(...j.f.map(([b,x,y,s,r,z,k,d])=>{const e=new Image;e.className='fl';e.alt='';e.src=U('flo-'+b);at(e,x,y,s,s,`z-index:${z?4:1};--r:${r}deg;--k:${k};--t:${d}s;--ox:${(x-px)*.1}px;--oy:${(y-py)*.07}px`);return e}));at(S.q('.wd'),...j.name);for(const e of S.a('.ov')){at(e,px,py,pw,ph);const w=e.querySelector('.w');fill(w,w.dataset.w,pw*.9,ph*.6)}},
  async name(S,s,p,j,ok){await font(s);if(ok())fill(S.q('.wd'),s,...SPOT[p].name.slice(2))},
  state(S,i){S.a('.ov').forEach((x,k)=>x.classList.toggle('on',k==i-2))}}};
const JS={hair:'mir',bistro:'han'};
Scene=class{
  constructor(host,kind,{lite=0,photo=1,bar=1}={}){this.k=kind;this.c=K[kind];this.lite=lite;this.np=!photo;this.el=document.createElement('div');host.append(this.el);const r=this.r=this.el.attachShadow({mode:'open'}),c=this.c;
    r.innerHTML=`<style>${CSS}</style><div class="in ${kind}${lite?' lite':''}${photo?'':' np'}${bar?'':' nobar'}" data-s="0">${c.pre||''}<div class="pl">${c.html}</div><span class="pr">가</span><div class="top"><b class="nm"></b><a href="tel:01000000000">010-0000-0000</a></div>${c.tx.map(([a,b],i)=>`<div class="tx${i?'':' on'}${c.f&&!i?' f':''}"><h2>${a}</h2><p>${b}</p></div>`).join('')}<div class="bar"><div>${c.bar[0]}<small>${c.bar[1]}</small></div><a href="#">${c.bar[2]}</a></div></div>`;
    this.in=this.q('.in');this.r.addEventListener('click',e=>{const a=e.target.closest('.bar a');if(a)e.preventDefault()});this.i=-1;this.state(0)}
  q(s){return this.r.querySelector(s)}a(s){return ALL(s,this.r)}
  size(w,h){if(!this.lite)this.in.classList.toggle('big',this.q('.pr').offsetHeight>22);if(w==this.w&&h==this.h)return;this.w=w;this.h=h;this.el.style.cssText=`width:${w}px;height:${h}px`;Object.assign(this.in.style,{width:w+'px',height:h+'px'});const r=w/h,p=r<.8?'tall':r<1.42?'fold':'wide',[W,H]=SIZE[p],k=Math.max(w/W,h/H),e=this.q('.pl').style;e.width=W+'px';e.height=H+'px';e.transform=`translate(${(w-W*k)/2}px,${(h-H*k)*(r>1.9&&this.c.y.slim||this.c.y[p])}px) scale(${k})`;this.in.dataset.p=p;if(p==this.p){if(this.np&&this.k=='bistro')this.q('.mat').style.cssText=e.cssText;return}this.p=p;const go=async()=>{const n=JS[this.k],j=n?PLATE[n+p]:{};await font('',this.k);if(this.p!=p)return;this.j=j;this.c.fit(this,p,j);this.draw()};go()}
  name(s){if(s===this.s)return;this.s=s;this.q('.nm').textContent=s;clearTimeout(this.tm);this.tm=setTimeout(()=>this.draw(),this.once?160:0);this.once=1}
  draw(){if(!this.j||this.s==null)return;const s=this.s,p=this.p;this.c.name(this,s,p,this.j,()=>this.s==s&&this.p==p).then(()=>{this.ready=s})}
  state(i){if(i==this.i)return;this.i=i;this.in.dataset.s=i;this.a('.tx').forEach((x,k)=>x.classList.toggle('on',k==i));this.c.state(this,i)}
};
Scene.has=t=>!!K[t];
}
const FLOOR={wide:{ar:16/9,x:2.4,q:[[.21481,.4501],[.78519,.4501],[1.18432,1.04611],[-.18433,1.04611]]},tall:{ar:1/2.05,x:2.4,q:[[-.33884,.45971],[1.33884,.45971],[2.51281,.94092],[-1.51281,.94092]]}};
const TRW=/(입주|이사|거주|홈|종합|청소|클린|크린|케어)/,two=s=>{s=s.trim().slice(0,40);if(s.includes(' ')){const w=s.split(/\s+/);let b=[s],best=9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),d=Math.abs(a.length-c.length*.8);if(d<best){best=d;b=[a,c]}}return b}const m=s.length>14?-1:s.slice(1).search(TRW);if(m>=0&&s.length>4&&s.length-m-1>=2)return[s.slice(0,m+1),s.slice(m+1)];return s.length>5?[s.slice(0,Math.ceil(s.length/2)),s.slice(Math.ceil(s.length/2))]:[s]};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const getImg=u=>getImg[u]??=(async()=>{const i=new Image;i.src=u;await i.decode().catch(()=>new Promise(r=>{i.onload=i.onerror=r;if(i.complete)r()}));return i})();
const rest=()=>new Promise(r=>setTimeout(r));
async function floorName(cv,a,c,m,s){const me=cv._n=(cv._n||0)+1;await document.fonts.load("800 100px 'Pretendard Variable'",s).catch(()=>0);const W=a.naturalWidth,H=a.naturalHeight,ar=W/H,tall=m.w/m.h<.66,V=FLOOR[tall?'tall':'wide'],crop=ar>V.ar?[0,1-V.ar/ar,1,V.ar/ar]:[(1-ar/V.ar)/2,0,ar/V.ar,1];
  const [p0,p1,p2,p3]=V.q,X=u=>(u-crop[0])/crop[2],Y=v=>(v-crop[1])/crop[3],y0=Y(p0[1]),y1=Y(p3[1]),w0=X(p1[0])-X(p0[0]),w1=X(p2[0])-X(p3[0]),cx=X(.5);
  const wid=y=>w0+(w1-w0)*(y-y0)/(y1-y0),vf=y=>{const w=wid(y);return (1/w0-1/w)/(1/w0-1/w1)};
  const Q=W>2000?2:1,TW=1536*Q,TH=1106*Q,M=1.6,B=(sx,sy)=>[(((sx-cx)/wid(sy))/M+.5)*TW,((vf(sy)-.5)/M+.5)*TH];
  const T=cvs(TW,TH),g=T.getContext('2d'),L=two(s);g.fillStyle='#fff';g.font="800 200px 'Pretendard Variable',sans-serif";if('letterSpacing' in g)g.letterSpacing='-9px';
  const ms=L.map(l=>{const q=g.measureText(l);return{l,w:q.actualBoundingBoxLeft+q.actualBoundingBoxRight,a:q.actualBoundingBoxAscent,d:q.actualBoundingBoxDescent,x:q.actualBoundingBoxLeft}}),n=ms.length,asp=m.h/m.w,side=tall?.045:.07,T0=tall?.535:.45,T1=Math.min(tall?.8:.805,1-(m.foot+(m.h<520?14:62))/m.h),want=ms.map(q=>Math.min(tall?.2:.34,(1-2*side)/q.w*(q.a+q.d)/asp*(n>1?1:1.1))),_=n>1&&!tall&&(want[0]*=1.34),sum=want.reduce((x,y)=>x+y,0),gap=.012,k=Math.min(1,(T1-T0-gap*(n-1))/sum);
  let y=T1-(sum*k+gap*(n-1));const b0=Math.max(0,Math.floor(Math.max(y0,y-.012)*H)),b1=Math.min(H,Math.ceil((T1+.016)*H));ms.forEach((q,i)=>{const h=want[i]*k,t=B(side,y)[1],[bl,bt]=B(side,y+h),br=B(1-side,y+h)[0],sx=(br-bl)/q.w,sy=(bt-t)/(q.a+q.d);y+=h+gap;g.save();g.translate(bl+q.x*sx,t+q.a*sy);g.scale(sx,sy);g.fillText(q.l,0,0);g.restore()});
  const K=cvs(W,H),kg=K.getContext('2d');let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647-.5,wave=[rnd()];let t0=performance.now();for(let Yp=b0;Yp<b1;Yp++){if(performance.now()-t0>6){await rest();if(cv._n!==me)return;t0=performance.now()}const v=(Yp+.5)/H,a0=B(0,v),a1=B(1,v),dy=Math.max(.8,B(0,v+1/H)[1]-a0[1]);if(a0[1]<0||a0[1]>=TH-1)continue;const q=Yp*70/H,i=Math.floor(q),u=q-i,t=u*u*(3-2*u);while(wave.length<i+2)wave.push(rnd());const j=(wave[i]*(1-t)+wave[i+1]*t)*W*.0022*wid(v);kg.drawImage(T,a0[0],a0[1],a1[0]-a0[0],dy,j,Yp,W,1.4)}
  const O=cvs(W,H),o=O.getContext('2d'),E=cvs(W,H),e=E.getContext('2d'),paint=async(al,f)=>{e.globalCompositeOperation='source-over';e.globalAlpha=1;e.clearRect(0,0,W,H);f();o.globalAlpha=al;o.drawImage(E,0,0);await rest()},D=H*.0022;
  await rest();o.drawImage(a,0,0);await rest();for(const x of [e,o]){x.beginPath();x.rect(0,b0,W,b1-b0);x.clip()}
  await paint(1,()=>{e.drawImage(c,0,0,W,H);e.globalCompositeOperation='multiply';e.fillStyle='rgb(206,190,170)';e.fillRect(0,0,W,H);e.globalCompositeOperation='destination-in';e.drawImage(K,0,0)});
  await paint(.42,()=>{e.drawImage(K,0,0);e.globalCompositeOperation='source-in';e.fillStyle='#2a1a0c';e.fillRect(0,0,W,H);e.globalCompositeOperation='destination-out';e.drawImage(K,-D*.3,D)});
  await paint(.22,()=>{e.drawImage(K,0,D*.7);e.globalCompositeOperation='source-in';e.fillStyle='#fff';e.fillRect(0,0,W,H);e.globalCompositeOperation='destination-out';e.drawImage(K,0,0)});
  if(cv._n!==me)return;cv.width=W;cv.height=H;cv.getContext('2d').drawImage(O,0,0);return true}
const FACE=f=>({serif:'SC,serif',round:"RD,'Pretendard Variable',sans-serif",bold:"BH,'Pretendard Variable',sans-serif"}[f]||"'Pretendard Variable',sans-serif");
const nearKey=(ar,g,t='clean')=>t!='clean'?(g=='t'?(ar<=.565?'ta':'tb'):ar>=2?'wb':ar>=1.6?'wa':'wc'):(g=='t'?['ta','tm','tb','th','tg','tf']:ar<1?['tg','tf']:['wa','wb','wc','wd','we','wf']).sort((a,b)=>{const f=k=>Math.abs(Math.log(ar/(SHOTS.clean[k].w/SHOTS.clean[k].h)));return f(a)-f(b)})[0];
const shUrl=(k,n,hi)=>`${ART}sh/${k}-${n}${hi&&SHARP.matches&&/^w[abde]$/.test(k)?'-2':''}.webp`;
class Shot{
  constructor(host){this.el=document.createElement('div');this.el.className='shot';host.append(this.el);this.off=-1}
  load(t,k,one=0){if(Scene.has(t))return this.scene(t,k,one);const id=t+k+one;if(this.id==id)return;this.id=id;this.sc=null;const m=this.m=SHOTS[t][k],P=n=>shUrl(k,n,this.hi),el=this.el;this.t=t;this.k=k;this.one=one;this.w=m.w;this.h=m.h;el.style.width=m.w+'px';el.style.height=m.h+'px';this.nm=this.drew='';this.off=-1;
    const N=m.n.map(s=>{const f=FACE(s.ff);return `<b class="nm" style="left:${s.al=='center'?s.x+s.w/2:s.x}px;top:${s.y+s.h/2}px;font:${s.fw} ${s.fs}px/1.2 ${f};letter-spacing:${s.ls}px;color:${s.c};--c:${s.al=='center'?'-50%':'0%'}"></b>`}).join('');
    el.innerHTML=`<div class="mv"><div class="bk" style="height:${m.h}px"><canvas></canvas>${one?'':`<div class="wp"><div><img src="${P('c')}" alt=""></div></div><i class="gm"></i>`}${N}</div>${one?'':`<div class="bk" style="height:${m.h}px"><img data-s="${P('k0')}" alt=""><div class="wp"><div><img data-s="${P('k1')}" alt=""></div></div><i class="gm"></i></div>`}</div>`;if(!one)setTimeout(()=>this.id==id&&el.querySelectorAll('[data-s]').forEach(i=>{i.src=i.dataset.s;i.decode?.().catch(()=>0)}),900);
    const q=c=>[...el.querySelectorAll(c)];this.mv=q('.mv')[0];this.wp=q('.wp').map(e=>[e,e.firstChild,e.nextElementSibling]);this.b=q('.nm');this.y(0)}
  scene(t,k,one,m=SHOTS[t][k]){const id='sc'+t+k+one+m.w+'x'+m.h;if(this.id==id)return;const el=this.el;this.id=id;this.t='scene';this.tr=t;this.k=k;this.one=one;this.w=m.w;this.h=m.h;this.m=0;this.nm='';this.off=-1;el.style.width=m.w+'px';el.style.height=m.h+'px';if(!this.sc||this.sc.k!=t||this.sc.lite!=one){el.innerHTML='';this.sc=new Scene(el,t,{lite:one,photo:t=='flower'})}this.sc.size(m.w,m.h);this.sc.state(0);this.mv=el;this.wp=[];this.b=[]}
  look(t,k,x){if(!x.w)return this.scene(t,k,1);const id=t+k+x.id;if(this.id==id)return;this.sc=null;const m0=SHOTS[t][k],IW=1440,z=Math.max(m0.w/IW,m0.h/900),q=x.w,c=q.al=='center',ox=c?(IW*z-m0.w)/2:0;this.id=id;this.t='pick';this.tr=t;this.k=k;this.one=1;this.w=m0.w;this.h=m0.h;this.m={w:m0.w,h:m0.h,H:m0.h,n:[q]};this.nm='';this.off=-1;const el=this.el;el.style.width=m0.w+'px';el.style.height=m0.h+'px';el.innerHTML=`<div class="mv"><img style="width:${IW*z}px;height:auto;margin-left:${-ox}px" src="${ART}tp/${t}-${x.id}-w.webp" alt="" loading="lazy"><b class="nm" style="left:${(c?q.x+q.w/2:q.x)*z-ox}px;top:${(q.y+q.h/2)*z}px;font:${q.fw} ${q.fs*z}px/1.2 ${FACE(q.ff)};letter-spacing:${q.ls*z}px;color:${q.c};--c:${c?'-50%':'0%'}"></b></div>`;this.mv=el.firstChild;this.wp=[];this.b=[el.querySelector('.nm')]}
  name(s){if(this.sc){this.sc.name(s);return}if(!this.m||s==this.nm)return;this.nm=s;const len=x=>[...x].reduce((a,c)=>a+(c==' '?.3:/[a-z0-9]/i.test(c)?.62:.97),0),d=TR[this.t=='pick'?this.tr:this.t][1];
    this.b.forEach((e,i)=>{const q=this.m.n[i];e.textContent=s;e.style.setProperty('--k',this.t=='clean'?Math.min(1,(this.m.w*(this.m.w<760?.58:.3)-q.x)/(len(s)*q.fs)):Math.min(this.k[0]=='w'?1:1.25,len(d)/Math.max(1.8,len(s))))});
    if(this.t=='clean'){clearTimeout(this.tm);const id=this.id,P=n=>shUrl(this.k,n,this.hi),m=this.m,go=async()=>{const [a,c]=await Promise.all([getImg(P('a')),getImg(P('c'))]);if(this.id!=id||this.nm!=s)return;const cv=this.el.querySelector('canvas');if(await floorName(cv,a,c,m,s)&&this.nm==s)this.drew=s};this.tm=setTimeout(go,this.drawn?220:0);this.drawn=1}}
  y(v){if(this.sc){if(!this.one)this.sc.state(v<.12?0:v<1.12?1:2);return}if(this.t!='clean'||this.one||v==this.off)return;this.off=v;const c=cl;this.mv.style.transform=`translate3d(0,${-io(c((v-1.85)/.9))*this.h}px,0)`;[c((v-.1)/1.4),c((v-2.75)/1.05)].forEach((p,i)=>{const w=this.wp[i];if(!w||w.p===p)return;w.p=p;const x=Math.min(this.w-1,(1-p)*this.w);w[0].style.transform=`translate3d(${-x}px,0,0)`;w[1].style.transform=`translate3d(${x}px,0,0)`;w[2].style.transform=`translate3d(${this.w*p}px,0,0)`;w[2].style.opacity=p>0&&p<1?1:0})}
}
const FI=(F,q)=>{let i=0;while(i<F.length-2&&F[i+1].p<=q)i++;return i};  
const quad=(w,h,q)=>{const [a,b,c,d]=q,x=[a,b,c,d].map(p=>p[0]),y=[a,b,c,d].map(p=>p[1]);const dx1=x[1]-x[2],dx2=x[3]-x[2],dx3=x[0]-x[1]+x[2]-x[3],dy1=y[1]-y[2],dy2=y[3]-y[2],dy3=y[0]-y[1]+y[2]-y[3];const den=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/den,k=(dx1*dy3-dx3*dy1)/den;const A=x[1]-x[0]+g*x[1],B=x[3]-x[0]+k*x[3],D=y[1]-y[0]+g*y[1],E=y[3]-y[0]+k*y[3];return `matrix3d(${[A/w,D/w,0,g/w,B/h,E/h,0,k/h,0,0,1,0,x[0],y[0],0,1].map(v=>+v.toFixed(8)).join(',')})`};
const SPILL=()=>{const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d'),m=g.createLinearGradient(0,6,0,92);m.addColorStop(0,'rgba(255,232,196,.75)');m.addColorStop(.4,'rgba(255,214,160,.28)');m.addColorStop(1,'rgba(255,200,140,0)');g.filter='blur(6px)';g.fillStyle=m;g.beginPath();g.moveTo(58,4);g.lineTo(198,4);g.lineTo(256,96);g.lineTo(0,96);g.fill();return c};
const HOLE=(m,f)=>{const c=document.createElement('canvas'),z=navigator.deviceMemory<=4?.75:1,w=c.iw=Math.round(m.width*z),h=c.ih=Math.round(m.height*z),g=c.getContext('2d'),u=f.p/23,d=f.d,e=f.e,X=c.mx=Math.round(w*.045),Y=c.my=Math.round(h*.045);c.width=w+2*X;c.height=h+Y+Math.round(h*.06);g.translate(X,Y);for(const [x,a] of [[0,1],[1,-1],[2*w-1,-1]])for(const [y,b] of [[0,1],[1,-1],[2*h-1,-1]]){g.save();g.translate(x,y);g.scale(a,b);g.drawImage(m,0,0,w,h);g.restore()}m.close?.();
  if(u>.05){const x=((d[1][0]+d[2][0])-(d[0][0]+d[3][0]))/2*.068*seg(u,.3,.42),l=u<.5?[e[0][0],e[1][0]]:[9,9];g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(d[0][0]*w,d[0][1]*h);g.lineTo(Math.min(d[1][0]+x,l[0])*w,d[1][1]*h);g.lineTo(Math.min(d[2][0]+x,l[1])*w,d[2][1]*h);g.lineTo(d[3][0]*w,d[3][1]*h);g.fill()}return c};
class Walk{
  constructor(box,{walk=true,day=false,real=0,low=()=>0}={}){this.low=low;/* 쪽 아래에 남겨 둘 높이(휴대폰의 띠) */this.walk=walk;this.day=day;this.real=real;/* real: 문 안에 그림 대신 진짜 홈페이지(첫 모습, door.js) */this.box=box;box.classList.add('stage');const hw=c=>`<div class="hw ${c}" role="img" aria-label="밤낮이 지은 예시 홈페이지"></div>`;box.insertAdjacentHTML('beforeend',`<div class="dk"><img alt="" decoding="async"></div>${hw('bb')}${hw('aa')}${hw('phw')}<div class="fr"></div><span class="sign wsign"><b data-shop></b></span>`);
    const q=c=>box.querySelector(c);this.fr=q('.fr');this.sg=q('.wsign');this.dk=q('.dk');for(const [k,c] of [['A','.aa'],['B','.bb'],['C','.phw']]){const e=q(c);this[k]={e,s:real&&k=='A'?real(e):new Shot(e)};e.insertAdjacentHTML('beforeend','<i class="in0"></i>');this[k].i=e.lastChild}this.A.s.hi=walk;
    this.lt=SPILL();this.lt.className='lt';this.fr.append(this.lt);this.im={};this.u=0;this.t=walk?0:1;this.size();addEventListener('named',()=>this.names());addEventListener('resize',()=>{if(!this.size())return;if(this.tr){this.pages();this.back();this.load()}this.draw()})}
  pages(){const ah=this.vh-this.lo,w=this.k=='wide',b=w?'wa':'ta',k=nearKey(this.vw/ah,w?'w':'t',this.tr),sc=this.real||Scene.has(this.tr),m=sc?{w:this.vw,h:ah}:SHOTS[this.tr][k],fx=this.vw/m.w,fy=ah/m.h,r=fy/fx;this.st=this.tr=='clean'&&r>.9&&r<1.1?r:1;this.fx=this.tr!='clean'&&fy<=fx||this.st!=1?fx:Math.max(fx,fy);const dv=m.w/(w?WK.pcAR:WK.phAR)/m.h;this.two=(sc||k!=b)&&!(dv>.86&&dv<1.17);if(this.walk){if(sc)this.A.s.scene(this.tr,k,0,m);else this.A.s.load(this.tr,k);this.fit(this.A)}else this.A.s.id=0;this.hasB=!this.real&&(this.two||!this.walk);/* 편 폴드의 청소는 책상 위에서 첫 화면만(닦는 장면까지 겹쳐 두면 휴대폰이 무거워요) */const lite=w&&this.vw<=760&&this.tr=='clean';this.B.e.classList.toggle('lite',lite);this.C.e.classList.toggle('lite',lite);if(this.hasB){this.B.s.load(this.tr,b,!this.walk||lite?1:0);this.fit(this.B)}this.sw=!this.real&&(w||k=='tf');if(this.sw){this.C.s.load(this.tr,'ta',!this.walk||lite?1:0);this.fit(this.C)}this.y=-1;this.names()}
  fit(p){sty(p.e,{width:p.s.w+'px',height:p.s.h+'px'})}
  names(){for(const p of [this.A,this.B,this.C])if(p.s.id)p.s.name(shop)}
  size(){const vw=this.box.clientWidth,vh=this.box.clientHeight,lo=this.low();if(vw==this.vw&&vh==this.vh&&lo==this.lo)return false;this.vw=vw;this.vh=vh;this.lo=lo;this.k=vw/vh<(this.day&&vw>760?.72:.8)||this.tr=='clean'&&!this.day&&vw<=760&&vw<vh?'tall':'wide';return true}
  trade(t){this.want=t;if(this.walk&&!this.go||this.tr==t)return;this.tr=t;this.vw=0;this.size();this.pages();this.bk=0;this.back();this.load()}
  back(){if(this.real)return;const s=`${ART}${sharp(`top-${this.k}-${this.day?'day':WK.top.includes(this.tr)?this.tr:WK.top[0]}`)}.webp`;if(this.bk!=s){this.bk=s;this.dk.firstChild.src=s}}
  async load(){
    if(!this.walk||!this.go)return;
    const nm=`${this.k}-${this.tr}`;
    this.blur();for(const k in this.im)if(k!=nm){this.im[k].stop.abort();this.im[k].forEach(b=>b.remove());delete this.im[k]}
    if(this.im[nm])return;
    const L=this.im[nm]=[],stop=new AbortController;Object.defineProperties(L,{stop:{value:stop},on:{value:0,writable:true},hd:{value:[],writable:true}});const mine=()=>this.im[nm]===L,most=navigator.connection?.saveData?12:99;
    const put=async(i,b)=>{try{const m=await createImageBitmap(new Blob([b],{type:'image/webp'}));if(!mine())return m.close();this.fr.append(L[i]=HOLE(m,WK[this.k][i]));this.draw();if(!L.on){L.on=1;say('walk')}}catch{/* 풀지 못한 장은 이웃한 장이 대신해요 */}};
    try{
      const rd=(await fetch(`${ART}wk/${nm}.bin`,{signal:stop.signal})).body.getReader();let buf=new Uint8Array(0),H=null,n=0;
      const need=async k=>{const L2=[buf];let got=buf.length;while(got<k){const {done,value}=await rd.read();if(done)throw 0;L2.push(value);got+=value.length}if(L2.length>1){buf=new Uint8Array(got);let o=0;for(const x of L2){buf.set(x,o);o+=x.length}}const a=buf.slice(0,k);buf=buf.slice(k);return a};
      H=JSON.parse(new TextDecoder().decode(await need(new DataView((await need(4)).buffer).getUint32(0,true))));L.hd=H.b||[];
      let jobs=[];for(const [i,k] of H.o){if(n++>=most){stop.abort();break}jobs.push(put(i,await need(k)));if(jobs.length>=3)jobs=[Promise.race(jobs)]}
    }catch{/* 끊기면 온 장까지만 써요 */}
  }
  begin(){if(this.go)return;this.go=1;if(this.want){this.trade(this.want);this.set(this.u,Math.max(0,this.y??0),this.t)}}
  get ok(){return !!this.im[`${this.k}-${this.tr}`]?.on}
  set(u,y=0,t=0){if(this.hq&&(Math.abs(u-this.u)>2e-4||t>0||u>=1))this.blur();if(Math.abs(u-this.u)>2e-4&&u>0&&u<1&&!this.real)this.rest(0);this.u=u;this.t=t;if(y!=this.y&&this.tr){this.y=y;for(const p of [this.A,this.B,this.C])if(p.s.id)p.s.y(y)}this.draw()}
  rest(to){clearTimeout(this.sl);this.to=to;if(!to)this.sl=setTimeout(()=>this.rest(1),110);if(this.sr||(this.sn||0)==to)return;let was=0;const f=n=>{const d=was?(n-was)/(this.to?220:90):0;was=n;this.sn=cl((this.sn||0)+(this.to?d:-d));this.sr=0;if(this.to)this.draw();if(this.sn!=this.to)this.sr=requestAnimationFrame(f);else if(this.to&&this.one>=0&&this.t<=0&&this.u>0&&this.u<1)this.clear(this.one)};this.sr=requestAnimationFrame(f)}
  async clear(j){const L=this.im[this.k+'-'+this.tr];if(!L||this.hq?.j===j||this.vw<=760||navigator.connection?.saveData||!L.hd.includes(j))return;this.blur();const q=this.hq={j};try{const m=await createImageBitmap(await (await fetch(`${ART}wk/2/${this.k}-${this.tr}-${j}.webp`)).blob());if(this.hq!=q)return m.close();const c=HOLE(m,WK[this.k][j]);c.className='hq';this.fr.append(q.c=c);this.draw();requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('on')));q.t=setTimeout(()=>{q.on=1;this.draw()},260)}catch{/* 못 받으면 지금 장 그대로 */}}
  blur(){const q=this.hq;if(!q)return;clearTimeout(q.t);q.c?.remove();this.hq=0}
  draw(){if(!this.tr)return;const {vw,vh,u,t}=this,F=WK[this.k],n=F.length,AR=WK.ar[this.k],W=Math.max(vw,vh*AR),H=W/AR;
    const show=t<=0&&u<1;
    if(t>0){sty(this.lt,{visibility:'hidden'});for(const c of this.im[this.k+'-'+this.tr]||[])if(c)sty(c,{visibility:'hidden'})}if(t<=0){const x0=this.k=='wide'?mixv(Math.max(vw-W,20-.4635*W),(vw-W)/2,u):(vw-W)/2,y0=mixv(vh-H,(vh-H)/2,u),P=p=>[x0+p[0]*W,y0+p[1]*H];
      const f=u*23,i=FI(F,f),A=F[i],B=F[i+1],fr=(f-A.p)/(B.p-A.p),mx=(a,b)=>a.map((p,j)=>[mixv(p[0],b[j][0],fr),mixv(p[1],b[j][1],fr)]),lg=(a,b)=>a*Math.pow(b/a,fr);
      const bx=q=>{const l=(q[0][0]+q[3][0])/2,r=(q[1][0]+q[2][0])/2,tp=(q[0][1]+q[1][1])/2,b=(q[2][1]+q[3][1])/2;return [(l+r)/2,(tp+b)/2,r-l,b-tp]},a=bx(A.d),b=bx(B.d),D=[mixv(a[0],b[0],fr),mixv(a[1],b[1],fr),lg(a[2],b[2]),lg(a[3],b[3])];
      const open=u>.05,dq=mx(A.d,B.d).map(P),ed=mx(A.e,B.e).map(P),ext=D[2]*W*.068*seg(u,.3,.42);dq[1][0]+=ext;dq[2][0]+=ext;const dh=D[3]*H,dw=D[2]*W+ext,lim=u<.5?[ed[0][0],ed[1][0]]:[1e5,1e5];
      const L=this.im[this.k+'-'+this.tr]||[],near=j=>{for(let r=0;r<n;r++){if(L[j-r])return j-r;if(L[j+r])return j+r}return-1},on={};
      if(show&&u>0){const put=(j,al,z)=>{const j2=near(j);if(j2<0||al<=0||on[j2])return;const q=bx(F[j2].d),sx=D[2]/q[2],sy=D[3]/q[3],at=c=>{const kx=W*sx/c.iw,ky=H*sy/c.ih;return `translate(${x0+(D[0]-q[0]*sx)*W-c.mx*kx}px,${y0+(D[1]-q[1]*sy)*H-c.my*ky}px) scale(${kx},${ky})`},hq=this.hq&&this.hq.j==j2&&this.hq;on[j2]=1;this.one=al==1?j2:-1;sty(L[j2],{visibility:hq&&hq.on?'hidden':'visible',opacity:al,zIndex:z,transform:at(L[j2])});if(hq&&hq.c)sty(hq.c,{transform:at(hq.c),zIndex:2})};
        const hd=j=>L.hd&&L.hd.includes(j),fs=mixv(fr,hd(i)!=hd(i+1)?+hd(i+1):fr>.5?1:0,this.sn||0),a=seg(fs,0,.5),b=1-seg(fs,.5,1);put(i+1,a,2);put(i,b,1)}
      for(const j in L)if(!on[j])sty(L[j],{visibility:'hidden'});
      const o=show&&open?seg(u,.05,.22)*(1-seg(u,.7,.95))*.8:0;if(o>0){const l=dq[3],r1=Math.min(dq[2][0],lim[1]),ww=r1-l[0],k=(dq[2][1]-l[1])/(ww||1),a=ww*1.84/256,b=dh*.42/96,X=-ww*.42;sty(this.lt,{visibility:'visible',opacity:o,transform:`matrix(${a},${k*a},0,${b},${l[0]+X},${l[1]+k*X-2})`})}else sty(this.lt,{visibility:'hidden'});
      const sq=mx(A.s,B.s).map(P),s0=F[0].s,bw=(s0[1][0]-s0[0][0])*W*2,bh=(s0[3][1]-s0[0][1])*H*2;sty(this.sg,{left:0,top:0,width:bw+'px',height:bh+'px',visibility:show&&u>0?'visible':'hidden',transform:`translate(${sq[0][0]}px,${sq[0][1]}px) scale(${(sq[1][0]-sq[0][0])/bw},${(sq[3][1]-sq[0][1])/bh})`,'--n':Math.max(5,[...shop].length+1)});
      const l0=Math.min(dq[0][0],dq[3][0]),r0=Math.max(dq[1][0],dq[2][0]),t0=Math.min(dq[0][1],dq[1][1]),sh=1-seg(u,.62,.95);
      const full=this.fx,RR=this.tr=='clean'?1.2:1,lay=(p,on,cap)=>{const st=p==this.A?this.st:1,w=p.s.w,h=p.s.h;let s=Math.min(cap,Math.max(dw/w,dh/h)),sy=s;/* 문의 모양에 맞춰 조금 늘렸다가, 다 들어오면 화면의 모양으로 */if(p==this.A&&RR>1){s=Math.min(cap,dw/w);sy=Math.min(cap*st,dh/h);if(sy>s*RR)s=sy/RR;else if(s>sy*RR)sy=s/RR}const X=Math.max(Math.min((l0+r0)/2-w*s/2,Math.max(l0,0)),Math.min(r0,vw)-w*s);sty(p.e,{visibility:(open||this.real)&&on>0?'visible':'hidden',opacity:open?on:.01,transform:`translate(${u>=1?(vw-w*s)/2:X}px,${u>=1?0:Math.max(0,t0)}px) scale(${s},${sy})`,boxShadow:'none',borderRadius:'0px',zIndex:1});sty(p.i,{opacity:sh})};
      if(u>=1&&!this.real)this.desk(0,1);else{sty(this.dk,{visibility:'hidden'});sty(this.B.e,{visibility:'hidden'})}if(u>=1)lay(this.A,1,full);else if(!this.sw){lay(this.A,1,full);sty(this.C.e,{visibility:'hidden'})}else{const k=seg(dw/vw,.44,.58);lay(this.C,k>=1?0:1,9);lay(this.A,Math.max(k,.01),full)}}
    else this.desk(t)}
  desk(t,pre){const {vw,vh}=this;{const Q=WK['top'+this.k],wd0=this.k=='wide',q0=wd0?Q.pc:Q.ph,AT=WK.ar['top'+this.k],w=Math.max(vw,this.day&&wd0&&vw<vh*1.1?Math.min(vh*AT*.8,vw/.56):vh*AT),h=w/AT,bx0=(vw-w)*(wd0?WK.ax:.5),by0=wd0?(vh-h)*(h<vh?.83:.5):this.day&&vw>760?.215*vh-q0[0][1]*h/* 세워 든 태블릿: 견본이 제목 바로 아래에서 시작하게 */:vh-h-(this.day?.083:.064)*vh;const l=Math.min(q0[0][0],q0[3][0])*w,r=Math.max(q0[1][0],q0[2][0])*w,tp=q0[0][1]*h;const e=io(t),S0=vw/(r-l),S=S0*Math.pow(1/S0,e),kk=(S0-S)/(S0-1||1),tx=mixv(-l*S0,bx0,kk),ty=mixv(-tp*S0,by0,kk);
      sty(this.sg,{visibility:'hidden'});sty(this.dk,{visibility:'visible',width:w+'px',height:h+'px',transform:`translate(${tx}px,${ty}px) scale(${S})`});const M=q=>q.map(p=>[tx+p[0]*w*S,ty+p[1]*h*S]),q1=M(q0),ar=wd0?WK.pcAR:WK.phAR,rad=wd0?0:Math.round(390*.105*e),ring=wd0?5:4;
      const top=Math.min(q1[0][1],q1[1][1]),ov=vh/(vw/ar),fill=Math.max(Math.min(1,(vh-top)*1.04/(Math.max(q1[2][1],q1[3][1])-top)),mixv(ov,1,io(seg(t,0,.25)))),z=io(seg(t,0,.25)),fillA=this.lo?Math.max(Math.min(1,(vh-this.lo*(1-z)-top)*1.04/(Math.max(q1[2][1],q1[3][1])-top)),mixv(ov*(1-this.lo/vh),1,z)):fill;const put=(p,on,rd)=>{sty(p.i,{opacity:0});sty(p.e,{visibility:on>0?'visible':'hidden',opacity:on,transform:quad(p.s.w,p==this.A&&this.walk?p.s.h/fillA:p.s.h,p==this.C?M(Q.ph):q1),boxShadow:p==this.A&&this.hasB?'none':`0 0 0 ${ring}px #0d0e12`,borderRadius:`${rd}px`})};
      if(this.hasB)put(this.B,1,rad);if(pre);else if(this.walk)put(this.A,this.hasB?ov>1.05?1-seg(t,.08,.26):1-seg(t,.3,.38):1,this.hasB?0:rad);else sty(this.A.e,{visibility:'hidden'});if(wd0){put(this.C,1,41);sty(this.C.e,{zIndex:pre?0:2})}else sty(this.C.e,{visibility:'hidden'})}
  }
}
class Pick{
  constructor(box,walk){
    this.box=box;this.wa=walk;this.st=$('.pks',box);this.at=-1;this.near=false;
    new IntersectionObserver(e=>{if(!this.near&&e.some(x=>x.isIntersecting)){this.near=true;this.make()}},{rootMargin:'90% 0px'}).observe(box);
    new IntersectionObserver(e=>{for(const x of e){if(x.intersectionRatio>.45){this.st.classList.add('open');this.play()}else if(!x.isIntersecting){this.st.classList.remove('open');this.play()}}},{threshold:[0,.5]}).observe(box);
    this.st.addEventListener('scroll',()=>{if(!this.q)this.q=requestAnimationFrame(()=>{this.q=0;this.now()})},{passive:true});
    this.st.addEventListener('click',e=>{const c=e.target.closest('.tc');if(c)this.go(+c.dataset.i)});
    $$('[data-mv]',box).forEach(b=>{b.onclick=()=>this.go(this.at+Number(b.dataset.mv))});
    addEventListener('named',()=>this.L&&(this.names(),this.link()));
    addEventListener('trade',()=>this.make());
    $('[data-use]',box).addEventListener('click',()=>{const x=this.L?.[this.at];if(x)setLook(x.id)});
    new ResizeObserver(()=>{const k=this.at;this.fit();if(k>=0)this.go(k,true)}).observe(this.st);
  }
  make(){
    if(!this.near)return;
    const T=this.L=TPL[trade];clearTimeout(this.pl);this.sc=null;
    this.st.innerHTML=T.map((x,i)=>this.card(x,i)).join('');
    $('.pkd',this.box).innerHTML='<i></i>'.repeat(T.length);
    this.at=-1;this.names();this.fit();this.go(2,true);this.now();
    this.fill();
  }
  card(x,i){
    const n=x.n,c=n&&n.al=='center',f=n&&FACE(n.ff);
    const st=n&&`left:${c?195:n.x}px;top:${n.y+n.h/2}px;font:${n.fw} ${n.fs}px/1.2 ${f};letter-spacing:${n.ls}px;color:${n.c};--c:${c?'-50%':'0%'};transform-origin:${c?'50%':'0%'} 50%`;
    const inner=n?`<img data-s="${ART}tp/${trade}-${x.id}.webp" alt="" width="390" height="780"><b class="tn" style="${st}"></b>`:(Scene.has(trade)?'<span class="sc" style="display:block"></span>':'<canvas width="780" height="1560"></canvas>');
    return `<button type="button" class="tc" data-i="${i}" style="--d:${2-i}" aria-label="${x.nm} 틀"><span class="td"><span class="tp"><span class="ti">${inner}</span></span></span></button>`;
  }
  fill(){
    for(const i of $$('img[data-s]',this.st)){i.src=i.dataset.s;delete i.dataset.s;i.decode?.().catch(()=>0)}
    this.live();this.floor();
  }
  live(){const h=$('.sc',this.st);if(!h||h.firstChild)return;this.sc=new Scene(h,trade,{lite:1,photo:trade=='flower'});this.sc.size(390,780);this.sc.name(shop);this.play()}
  play(){clearTimeout(this.pl);if(!this.sc)return;const on=this.L[this.at]&&!this.L[this.at].n&&this.st.classList.contains('open');if(!on)return this.sc.state(0);let i=0;const go=()=>{i=(i+1)%4;this.sc.state(i);this.pl=setTimeout(go,i?3600:2600)};this.pl=setTimeout(go,1800)}
  link(){$('[data-use]',this.box).href=makeHref(this.L[this.at]?.id)}
  fit(){const c=$('.tc',this.st);if(c)this.st.style.setProperty('--k',c.clientWidth/390)}
  names(){
    const w=x=>[...x].reduce((a,c)=>a+(c==' '?.3:/[a-z0-9]/i.test(c)?.62:.97),0),z=Math.min(1.2,w(TR[trade][1])/Math.max(1.8,w(shop)));
    for(const e of $$('.tn',this.st)){e.textContent=shop;e.style.setProperty('--z',z)}
    this.sc?.name?.(shop);this.floor();
  }
  async floor(){
    const cv=$('canvas',this.st),of=shop;clearTimeout(this.tm);if(!cv||cv.dataset.of==of)return;
    const s=[this.wa.C.s,this.wa.A.s,this.wa.B.s].find(x=>x.id&&x.t=='clean'&&x.k[0]=='t'&&x.h/x.w>=1.99);
    if(s&&s.drew==of){cv.dataset.of=of;cv.getContext('2d').drawImage(s.el.querySelector('canvas'),0,0,780,s.h*780/s.w);return}
    this.tm=setTimeout(async()=>{
      if(s)return this.floor();
      const u=n=>getImg(`${ART}sh/ta-${n}.webp`),[a,c]=await Promise.all([u('a'),u('c')]),o=document.createElement('canvas'),m=SHOTS.clean.ta;
      await floorName(o,a,c,m,of);
      if(of==shop&&cv.isConnected){cv.dataset.of=of;cv.getContext('2d').drawImage(o,0,0,780,m.h*780/m.w)}
    },s?400:250);
  }
  x(i){const c=this.st.children[i];return c.offsetLeft+c.offsetWidth/2-this.st.clientWidth/2}
  go(i,fast){i=Math.max(0,Math.min(this.L.length-1,i));this.st.scrollTo({left:this.x(i),behavior:fast?'instant':'smooth'})}
  now(){
    let k=0,b=1e9;
    this.L.forEach((_,i)=>{const d=Math.abs(this.x(i)-this.st.scrollLeft);if(d<b){b=d;k=i}});
    if(k==this.at)return;
    this.at=k;this.play();this.link();const t=this.L[k],n=this.L.length;
    [...this.st.children].forEach((c,i)=>c.classList.toggle('on',i==k));
    $$('.pkd i',this.box).forEach((c,i)=>c.classList.toggle('on',i==k));
    $('.pkn b',this.box).textContent=t.nm;$('.pkn span',this.box).textContent=t.ln;
    for(const m of $$('[data-mv]',this.box)){const j=k+Number(m.dataset.mv);m.disabled=j<0||j>=n}
  }
}
const WD={
  clean:{q:'이번 토요일에 입주 청소 되나요? 24평이에요.',a:'네, 토요일 오후 1시가 비어 있어요. 24평은 보통 6시간쯤 걸려요.',w:['금 14:20','금 14:22','토 19:10'],d:5,pk:'토요일 오후 1시',b:[['09:00','창틀 청소','예약'],['13:00','입주 청소 24평']],s:[['단말기','결제 승인','90,000원'],['단말기','결제 승인','312,000원']],t:'402,000원',sp:['카드 402,000원']},
  hair:{q:'오늘 저녁에 커트 될까요? 주차도 되나요?',a:'네, 저녁 7시가 비어 있어요. 건물 뒤에 두 대까지 대실 수 있어요.',w:['금 14:20','금 14:22','금 19:50'],d:4,pk:'오늘 저녁 7시',b:[['11:00','열 펌','다녀갔어요'],['14:00','뿌리 염색','지금'],['19:00','여성 커트']],s:[['포스','결제 승인','45,000원'],['단말기','결제 승인','22,000원']],t:'177,000원',sp:['카드 177,000원']},
  bistro:{q:'오늘 저녁 여섯 명 자리 있어요?',a:'네, 저녁 6시 반에 안쪽 자리로 여섯 분 준비할게요.',w:['금 14:20','금 14:22','금 20:10'],d:4,pk:'오늘 저녁 6시 반',b:[['12:00','점심 4명','다녀갔어요'],['17:30','저녁 2명','예약'],['18:30','저녁 6명']],s:[['배달','새 주문 접수','24,000원'],['포스','결제 승인','78,000원']],t:'862,000원',sp:['카드 598,000원','배달 264,000원']},
  flower:{q:'내일 졸업식 꽃다발, 오전에 찾을 수 있어요?',a:'네, 오전 9시부터 찾으실 수 있어요. 원하는 색을 알려 주세요.',w:['금 14:20','금 14:22','토 09:10'],d:5,pk:'내일 오전 9시',b:[['09:00','졸업 꽃다발'],['11:00','생일 꽃다발','예약'],['15:00','화병 꽃','예약']],s:[['배달','새 주문 접수','60,000원'],['단말기','결제 승인','30,000원']],t:'90,000원',sp:['카드 30,000원','배달 60,000원']}};
const SRC={단말기:['c','카드 단말기'],포스:['c','포스'],배달:['d','배달 주문']};
const CARD={
  ask:w=>`<div class="m"><span>받은 문의</span><span>방금</span></div><div class="q an" style="--w:.2s">${w.q}</div><div class="dr an" style="--w:1s"><span>답 초안</span></div><div class="a an" style="--w:1.3s">${w.a}</div><div class="bt an" style="--w:2.1s"><span class="ps">이대로 보내기</span><span>고쳐서 보내기</span></div>`,
  book:w=>`<div class="m"><span>예약</span><span>새로 1건</span></div><div class="w7">${[...'월화수목금토일'].map((d,i)=>`<span${i==w.d?' class="on"':''}><i>${d}</i>${11+i}</span>`).join('')}</div>${w.b.map(([t,n,s])=>`<p${s?'':' class="an nw" style="--w:.5s"'}><b>${t}</b><span>${n}</span><em${s?'':' class="on"'}>${s||'받기'}</em></p>`).join('')}`,
  sale:w=>`${w.s.map(([k,n,v],i)=>`<div class="nt${i?' an dp':''}" style="--w:.6s"><i class="${SRC[k][0]}"></i><span><small>${SRC[k][1]}</small>${n}</span><b>${v}</b></div>`).join('')}<div class="sm"><span>오늘 매출</span><b class="sumv">${w.t}</b></div><div class="sp2 an" style="--w:1.9s"><div>${w.sp.map(x=>{const [a,b]=x.split(' ');return `<span>${a}</span><b>${b}</b>`}).join(' &nbsp; ')}</div></div>`};
const OPQ=STILL;
const cards=()=>$$('[data-card]').forEach(e=>{e.innerHTML=CARD[e.dataset.card](WD[trade]);});
addEventListener('trade',cards);
class Story{
  constructor(box,onStep){this.box=box;this.on=onStep||(()=>{});this.li=$$('ol>li',box);this.run=0;this.wait=[];
    const io=new IntersectionObserver(L=>L.forEach(x=>{const i=this.li.findIndex(l=>l.contains(x.target));if(x.isIntersecting||x.boundingClientRect.top<0)(this.wait[i]||[]).splice(0).forEach(f=>f())}),{threshold:[.25,.6]});
    this.li.forEach(x=>io.observe(x.querySelector('.cd')));
    $('[data-again]',box).addEventListener('click',()=>this.play());addEventListener('trade',()=>this.play());this.play()}
  html(){const w=WD[trade],nw=w.b.findIndex(b=>!b[2]),t=w.b[nw],[s0,s1]=w.s;
    const row=([k,n,v],c)=>`<div class="nt ${c}"><i class="${SRC[k][0]}"></i><span><small>${SRC[k][1]}</small>${n}</span><b>${v}</b></div>`;
    $$('time',this.box).forEach((e,i)=>e.textContent=w.w[i]);
    const [a,b,c]=this.li.map(x=>x.querySelector('.cd'));
    a.innerHTML=`<div class="m"><span>받은 문의</span><span>홈페이지에서</span></div><div class="q">${nb(w.q)}</div><div class="dr"><span>답 초안</span></div><div class="a">${nb(w.a)}</div><div class="snd"><div class="bt"><span>이대로 보내기</span><span>고쳐서 보내기</span></div><div class="slip"><b>${w.pk}</b><span>손님이 골랐어요</span></div></div>`;
    b.innerHTML=CARD.book(w);const p=$$('p',b)[nw];p.className='slip';p.innerHTML=`<b>${t[0]}</b><span>${nb(t[1])}</span><em>새 예약</em>`;
    c.innerHTML=`<div class="m"><span>결제 알림</span><span>휴대폰에서</span></div>${row(s0,'')}${row(s1,'slip')}<div class="sm"><span>오늘 매출</span><b class="sumv">${w.t}</b></div><div class="sp2"><div>${w.sp.map(x=>{const [m,n]=x.split(' ');return `<span>${m}</span><b>${n}</b>`}).join(' &nbsp; ')}</div></div>`;
    return w}
  async play(){
    const id=++this.run,w=this.html(),L=this.li;clearInterval(this.ci);this.on(0);
    if(OPQ||HTML.classList.contains('big')){L.forEach(x=>x.classList.add('go'));$('.bt',this.box).style.opacity=0;this.on(2);return}
    const ok=()=>id==this.run,EA='cubic-bezier(.2,.8,.2,1)',box=i=>L[i].querySelector('.cd').getBoundingClientRect(),see=i=>box(i).top<innerHeight*.72?0:new Promise(r=>(this.wait[i]??=[]).push(r));let at=0;const D=async ms=>{for(const t=performance.now()+ms;performance.now()<t&&ok()&&(at>1||box(at+1).top>innerHeight*.3||box(at).bottom>innerHeight*.3);)await new Promise(r=>setTimeout(r,Math.min(120,ms)))};
    const [a,b,c]=L.map(x=>x.querySelector('.cd')),[s0,s1,s2]=[a,b,c].map(x=>$('.slip',x)),bt=$('.bt',a),ct=$('.sumv',c),sp=$('.sp2',c),nw=$('.m',b).lastChild;
    const hid=new Map([s0,s1,s2,sp,nw,...$$('.q,.dr,.a,.bt',a)].map(e=>[e,e.animate([{opacity:0},{opacity:0}],{duration:1,fill:'both'})])),show=e=>hid.get(e).cancel();
    const up=(e,d=0,y=16)=>{show(e);return e.animate([{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:'none'}],{duration:700,delay:d,easing:EA,fill:'backwards'})};
    const N=x=>+x.replace(/\D/g,''),T=N(w.t),Z=N(w.s[1][2]);ct.textContent=won(T-Z);L.forEach(x=>x.classList.remove('go'));
    const fly=(f,t)=>{const p=f.getBoundingClientRect(),q=t.getBoundingClientRect(),dx=p.left+p.width/2-q.left-q.width/2,dy=Math.max(-420,p.top+p.height/2-q.top-q.height/2),side=Math.abs(dx)>40,mid=side?`translate(${dx*.5}px,${Math.min(dy,0)*.5-46}px) rotate(-2.5deg) scale(1.05)`:`translate(0,${dy*.45}px) scale(1.04)`;show(t);
      return t.animate([{opacity:0,transform:`translate(${dx}px,${dy}px) scale(.94)`},{opacity:1,offset:.12},{transform:mid,offset:.52},{opacity:1,transform:'none'}],{duration:1500,easing:'cubic-bezier(.5,.05,.2,1)'}).finished};
    await see(0);if(!ok())return;
    L[0].classList.add('go');for(const [q,d] of [['.q',200],['.dr',1200],['.a',1500],['.bt',2300]])up($(q,a),d);
    await D(3500);if(!ok())return;bt.firstChild.animate([{transform:'none'},{transform:'scale(.93)'},{transform:'none'}],{duration:420});
    await D(420);if(!ok())return;bt.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'});
    await D(500);if(!ok())return;up(s0,0,10);
    await D(1300);await see(1);if(!ok())return;
    L[1].classList.add('go');this.on(1);at=1;await fly(s0,s1);if(!ok())return;up(nw,0,0);await D(900);await see(2);if(!ok())return;
    L[2].classList.add('go');this.on(2);at=2;await D(500);if(!ok())return;
    await fly(s1,s2);if(!ok())return;
    let i=0;this.ci=setInterval(()=>{ct.textContent=++i<16?won(Math.round((T-Z+Z*i/16)/1000)*1000):won(T);if(i>=16)clearInterval(this.ci)},45);
    await D(500);if(ok())up(sp)}
}
{ const t = new Date().getHours(); HTML.dataset.now = t < 5 || t > 19 ? 'night' : t < 8 ? 'dawn' : t < 17 ? 'day' : 'dusk'; }
const HB = $('.hv'), WA = new Walk(HB, { walk: false, day: true });
const bench = () => WA.set(1, 0, 1);
addEventListener('trade', () => { WA.trade(trade); bench(); });
addEventListener('resize', bench);
const intro = async () => {
  const S = [WA.B.s, WA.C.s].filter((s) => s.id), box = $('.hero .ask input[type=text]'), hint = box.placeholder, word = shop, clean = trade === 'clean', wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  if (STILL || scrollY > 40 || !S.length) return;
  let live = true;
  const stop = () => { if (!live) return; live = false; box.placeholder = hint; HB.classList.remove('dust', 'wipe'); if (!clean) WA.names(); };
  for (const n of ['named', 'trade']) addEventListener(n, stop, { once: true });
  addEventListener('scroll', () => { if (scrollY > 60) stop(); }, { passive: true });
  if (clean) { HB.classList.add('dust', 'wipe'); for (const s of S) $('.bk', s.el).style.backgroundImage = `url(${shUrl(s.k, 'a', s.hi)})`; } else for (const s of S) s.name('');
  for (let i = 0; i < 40 && live && !S.every((s) => (clean ? s.drew === word : s.sc?.ready === '')); i++) await wait(100);
  await wait(500);
  for (const [i] of [...word].entries()) { if (!live) return; const now = [...word].slice(0, i + 1).join(''); box.placeholder = now; if (!clean) for (const s of S) s.name(now); await wait(clean ? 150 : 320); }
  HB.classList.remove('dust');
  await wait(2000); stop();
};
const answers = $('.gv dl'), FIRST = answers.innerHTML, four = (k) => [1, 2, 3, 4].map((i) => `${k}-${i}`);
const ASKS = {
  hair: [['무엇을 가장 잘하세요?', '얼굴형과 손질 습관을 먼저 묻고 자르기'], ['어디에 있어요?', '광주 봉선동'], ['시술과 값을 알려 주세요', '여성 커트 22,000원, 열 펌 110,000원부터'], ['언제 여세요?', '밤 10시까지, 한 분씩'], ['가게 사진 네 장', four('hair')]],
  bistro: [['어떤 가게인가요? 한마디로', '묵은지로 끓이는 찌개, 매일 만드는 반찬'], ['어디에 있어요?', '목포시 용해동'], ['대표 메뉴와 값을 알려 주세요', '묵은지 김치찌개 9,000원, 철판 닭갈비 12,000원'], ['언제 여세요?', '오전 11시부터 오후 9시까지'], ['음식과 가게 사진 네 장', four('dish')]],
  flower: [['무엇을 하는 가게인가요?', '새벽 시장에서 그날 꽃을 골라 와요'], ['어디에 있어요?', '전주 효자동'], ['많이 찾는 것과 값을 알려 주세요', '꽃다발 30,000원, 화병 꽃 60,000원'], ['언제 여세요?', '밤 10시까지'], ['꽃 사진 네 장', four('flower')]],
};
const GB = $('.gv .scr'), GL = new Shot(GB);
GL.el.setAttribute('role', 'img');
const ro = (s) => { const c = s.charCodeAt(s.length - 1) - 0xac00; return c < 0 || c > 11171 ? '(으)로' : c % 28 && c % 28 !== 8 ? '으로' : '로'; };
const built = () => {
  GL.load(trade, innerWidth > 760 ? 'wa' : 'ta', trade === 'clean' ? 1 : 0);
  GL.el.style.transform = `scale(${GB.clientWidth / GL.w})`;
  GL.name(shop);
  const b = document.createElement('b'); b.textContent = shop;
  $('.gx').replaceChildren(...(typed ? ['예시 답은 그대로 두고, 이름만 ', b, `${ro(shop)} 지어 봤어요.`] : ['예시 가게 ', b, `${trade === 'clean' ? '가' : '이'} 준 것은 이게 전부예요.`]));
};
addEventListener('trade', () => {
  answers.innerHTML = ASKS[trade] ? ASKS[trade].map(([q, a]) => `<div><dt>${q}</dt>${Array.isArray(a) ? `<dd class="four">${a.map((n) => `<img src="${ART}ph/${n}.webp" alt="" loading="lazy" decoding="async">`).join('')}</dd>` : `<dd>${nb(a)}</dd>`}</div>`).join('') : FIRST;
  GL.el.setAttribute('aria-label', `답과 사진으로 지은 ${TR[trade][0]} 홈페이지`);
  built();
});
addEventListener('named', built); addEventListener('resize', built);
let turn = 0, face = 0;
new IntersectionObserver(([e]) => { clearInterval(turn); if (e.isIntersecting && !STILL) turn = setInterval(() => GL.sc?.state(face = (face + 1) % 3), 3400); }, { threshold: .5 }).observe(GB);
new Pick($('.pk'), WA);
const POST = {
  clean: ['clean-2', '닦은 부엌의 후드와 타일', '후드 망까지 떼어<br>닦은 부엌', '기름 앉은 망은 떼어 담가 두고, 그사이 벽 타일을 닦았어요. 마지막에 망을 다시 끼워요', '50% 30%'],
  hair: ['hair-1', '불을 둘러 켠 둥근 거울', '거울에 불을<br>둘러 켠 자리', '둥근 거울 둘레에 불을 켰어요. 앉으면 얼굴에 그늘이 지지 않아서 색이 잘 보여요', '50% 40%'],
  bistro: ['dish-1', '두부와 파를 올린 찌개', '두부와 파를 올려<br>끓인 찌개', '큼직한 두부를 넣고 잘게 썬 파를 넉넉히 올렸어요. 냄비째 내니 끝까지 뜨거워요', '50% 48%'],
  flower: ['flower-1', '분홍 장미와 흰 꽃을 모은 다발', '분홍 장미를 모은<br>한 다발', '분홍 장미에 살구빛과 흰 꽃을 섞고, 둘레에는 초록 잎을 꽂았어요. 가까이서 보면 꽃잎이 겹겹이에요', '50% 52%'],
};
addEventListener('trade', () => {
  const [n, alt, head, text, at] = POST[trade], i = $('.bw img');
  i.src = `${ART}ph/${n}.webp`; i.alt = alt; i.style.objectPosition = at;
  $('.wt b').innerHTML = nb(head); $('.wt p').textContent = nb(text);
});
const note = $('.gox');
addEventListener('trade', () => $$('[data-st]').forEach((i) => { i.src = `${ART}st/${i.dataset.st}-${trade}.webp`; }));
addEventListener('named', () => { note.hidden = !typed; });
const BG = $('.op3 .bg'); let part = 0, morning = 0;
const hour = () => {
  clearTimeout(morning);
  light(BG, part < 2 ? day() : dusk());
  if (part === 2 && trade === 'flower') morning = setTimeout(() => light(BG, day()), 1500);
};
addEventListener('trade', hour);
new Story($('.op3'), (i) => { part = i; hour(); });
const OWN = $$('.own').map((e) => new Shot(e));
const mine = () => OWN.forEach((s, i) => {
  if (i === 0 || i === 3) s.load(trade, 'wa', 1); else s.look(trade, 'wa', TPL[trade][i - 1]);
  s.el.style.transform = `scale(${s.el.parentNode.clientWidth / s.w})`; s.name(shop);
});
let seen = false;
new IntersectionObserver((L, io) => { if (L.some((e) => e.isIntersecting)) { io.disconnect(); seen = true; mine(); } }, { rootMargin: '90% 0px' }).observe($('.t2'));
for (const n of ['trade', 'named', 'resize']) addEventListener(n, () => { if (seen) mine(); });
const adr = $('.adr2');
addEventListener('named', () => { adr.textContent = `bamnat.app/pro/${shop.replace(/\s+/g, '')}`; });
const PV = $('.won .pv'), PS = new Shot(PV); let pvOn = false;
PS.el.setAttribute('role', 'img');
const peek = () => { PS.load(trade, 'ta', 1); PS.el.style.transform = `scale(${PV.clientWidth / PS.w})`; PS.name(shop); PS.el.setAttribute('aria-label', '미리 보는 홈페이지'); };
new IntersectionObserver((L, io) => { if (L.some((e) => e.isIntersecting)) { io.disconnect(); pvOn = true; peek(); } }, { rootMargin: '90% 0px' }).observe(PV);
for (const n of ['trade', 'named', 'resize']) addEventListener(n, () => { if (pvOn) peek(); });
const END = $('.end');
addEventListener('trade', () => light(END, day()));
for (const x of $$('[data-dots]')) {
  const n = x.children.length, d = document.createElement('div'); d.className = 'dots'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i>'.repeat(n); x.after(d);
  const f = () => { const k = Math.round(x.scrollLeft / Math.max(1, x.scrollWidth - x.clientWidth) * (n - 1)); [...d.children].forEach((e, i) => e.classList.toggle('on', i === k)); };
  x.addEventListener('scroll', f, { passive: true }); f();
}
const tally = (a) => { try { fetch(`${SITE}api/stats/e`, { method: 'POST', keepalive: true, credentials: 'omit', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ b: '', k: 'join', i: '', p: location.pathname, a: '', r: '', e: [['ev:join-start', a.dataset.variant]] }) }); } catch { /* 못 세어도 그만 */ } };
document.addEventListener('click', (e) => { const a = e.target.closest('[data-ev=join-start]'); if (a) tally(a); }, true);
start(); intro();
})();
