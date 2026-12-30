// BUFFALO · include/game/clubskills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("getskills", function rule_getskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr"], [0]);
    try {
      $.arr = R.dict([
        1, R.dict([
          "sk1", R.dict([0, R.list([0, 0]), 1, R.list([2, 5]), 2, R.list([2, 10]), 3, R.list([3, 15]), 4, R.list([3, 20]), 5, R.list([4, 30]), 6, R.list([6, 40])]),
          "sk2", R.dict([
            0, R.list([0, 0, 0, 0]),
            1, R.list([2, 2, 4, 5]),
            2, R.list([3, 4, 6, 10]),
            3, R.list([3, 6, 8, 15]),
            4, R.list([4, 9, 10, 20]),
            5, R.list([5, 12, 20, 20]),
            6, R.list([5, 15, 25, 25])
          ])
        ]),
        2, R.dict([
          "sk1", R.dict([0, R.list([0, 0]), 1, R.list([2, 2]), 2, R.list([3, 4]), 3, R.list([4, 6]), 4, R.list([5, 8]), 5, R.list([6, 10]), 6, R.list([6, 12])]),
          "sk2", R.dict([0, R.list([0, 0]), 1, R.list([2, 6]), 2, R.list([3, 13]), 3, R.list([3, 20]), 4, R.list([4, 30]), 5, R.list([4, 40]), 6, R.list([5, 50])])
        ]),
        3, R.dict([
          "sk1", R.dict([0, R.list([0, 0]), 1, R.list([1, 20]), 2, R.list([2, 40]), 3, R.list([2, 60]), 4, R.list([3, 80]), 5, R.list([3, 100]), 6, R.list([4, 120])]),
          "sk2", R.dict([0, R.list([0, 0, 0]), 1, R.list([2, 2, 4]), 2, R.list([3, 4, 8]), 3, R.list([3, 6, 13]), 4, R.list([4, 8, 19]), 5, R.list([5, 10, 25]), 6, R.list([5, 12, 33])])
        ]),
        4, R.dict([
          "sk1", R.dict([0, R.list([0, 0]), 1, R.list([2, 2]), 2, R.list([3, 4]), 3, R.list([4, 6]), 4, R.list([5, 8]), 5, R.list([6, 10]), 6, R.list([7, 12])]),
          "sk2", R.dict([
            0, R.list([0, 0, 0, 0, 0]),
            1, R.list([2, 20, 1, 5, 10]),
            2, R.list([3, 40, 1, 10, 15]),
            3, R.list([4, 60, 2, 15, 20]),
            4, R.list([5, 80, 2, 20, 20]),
            5, R.list([5, 100, 2, 35, 25]),
            6, R.list([7, 125, 3, 50, 30])
          ])
        ]),
        5, R.dict([
          "sk1", R.dict([0, R.list([0, 0, 0]), 1, R.list([2, 4, 3]), 2, R.list([3, 8, 6]), 3, R.list([3, 12, 9]), 4, R.list([4, 16, 12]), 5, R.list([5, 20, 15]), 6, R.list([5, 24, 18])]),
          "sk2", R.dict([0, R.list([0, 0, 0]), 1, R.list([1, 7, 5]), 2, R.list([2, 14, 10]), 3, R.list([2, 21, 15]), 4, R.list([3, 28, 20]), 5, R.list([3, 35, 25]), 6, R.list([4, 44, 30])])
        ]),
        6, R.dict([
          "sk1", R.dict([
            0, R.list([0, 0, 0, 0]),
            1, R.list([2, 3, 1, 5]),
            2, R.list([2, 6, 2, 10]),
            3, R.list([3, 9, 3, 15]),
            4, R.list([3, 12, 5, 20]),
            5, R.list([4, 16, 8, 25]),
            6, R.list([5, 20, 13, 30])
          ]),
          "sk2", R.dict([0, R.list([0, 0]), 1, R.list([2, 3]), 2, R.list([3, 7]), 3, R.list([3, 11]), 4, R.list([4, 15]), 5, R.list([4, 18]), 6, R.list([5, 20])])
        ]),
        9, R.dict(["sk1", R.dict([0, R.list([0, 0, 0]), 1, R.list([1, 3, 8]), 2, R.list([2, 6, 16]), 3, R.list([3, 9, 24]), 4, R.list([3, 12, 32]), 5, R.list([4, 16, 40]), 6, R.list([5, 20, 50])])]),
        19, R.dict([
          "sk1", R.dict([
            0, R.list([0, 0, 0, 0]),
            1, R.list([1, 50, 10, 10]),
            2, R.list([2, 75, 20, 20]),
            3, R.list([3, 88, 30, 30]),
            4, R.list([4, 94, 40, 40]),
            5, R.list([5, 97, 50, 50]),
            6, R.list([6, 98, 60, 60])
          ]),
          "sk2", R.dict([0, R.list([0, 0]), 1, R.list([1, 2]), 2, R.list([2, 5]), 3, R.list([3, 8]), 4, R.list([4, 12]), 5, R.list([5, 16]), 6, R.list([6, 20])])
        ])
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("getskills2", function rule_getskills2(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr"], [0]);
    try {
      $.arr = c.table("BUFFALO/game/clubskills.func","arr");
      return null;
    } finally { R.release($); }
  });
  c.declare("get_research_cost", function rule_get_research_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr"], [0]);
    try {
      $.arr = c.table("BUFFALO/game/clubskills.func","arr__2");
      return null;
    } finally { R.release($); }
  });
  c.declare("gskill", function rule_gskill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr","club","kind","sk1lv"], [0]);
    try {
      c.f.getskills(R.slot($, "clskl"));
      $.sk2lv = R.copy($.sk1lv);
      if (R.bool((R.bool(R.eq($.club, 9)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curles").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        R.child(R.slot($, "arr"), "curcnt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 2));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newles").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
          R.child(R.slot($, "arr"), "newcnt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 2));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 1)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curdef").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newdef").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 1)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "curatt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        R.child(R.slot($, "arr"), "curpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 2));
        R.child(R.slot($, "arr"), "curdec").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 3));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newatt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
          R.child(R.slot($, "arr"), "newpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 2));
          R.child(R.slot($, "arr"), "newdec").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 3));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 2)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curacc").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newacc").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 2)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "curpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 3)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 3)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "curatt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        R.child(R.slot($, "arr"), "curfluc").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 2));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newatt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
          R.child(R.slot($, "arr"), "newfluc").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 2));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 4)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curacc").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newacc").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 4)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "curpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        R.child(R.slot($, "arr"), "cureff").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 2));
        R.child(R.slot($, "arr"), "curpro2").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 3));
        R.child(R.slot($, "arr"), "curdmg").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 4));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newpro").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
          R.child(R.slot($, "arr"), "neweff").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 2));
          R.child(R.slot($, "arr"), "newpro2").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 3));
          R.child(R.slot($, "arr"), "newdmg").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 4));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 5)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curhid").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        R.child(R.slot($, "arr"), "curact").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 2));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newhid").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
          R.child(R.slot($, "arr"), "newact").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 2));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 5)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "curmis").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        R.child(R.slot($, "arr"), "curpic").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 2));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newmis").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
          R.child(R.slot($, "arr"), "newpic").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 2));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 6)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "curhid").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        R.child(R.slot($, "arr"), "curact").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 2));
        R.child(R.slot($, "arr"), "curcnt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 3));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newhid").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
          R.child(R.slot($, "arr"), "newact").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 2));
          R.child(R.slot($, "arr"), "newcnt").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 3));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 6)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "curmis").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newmis").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 19)) && R.bool(R.eq($.kind, 1))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk1lv);
        R.child(R.slot($, "arr"), "wdmgdown").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 1));
        R.child(R.slot($, "arr"), "dmgdown").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 2));
        R.child(R.slot($, "arr"), "rpdec").value = (R.num(100) - R.num(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), $.sk1lv), 3)));
        if (R.bool((R.cmp($.sk1lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk1lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 0));
          R.child(R.slot($, "arr"), "newwdmgdown").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 1));
          R.child(R.slot($, "arr"), "newdmgdown").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 2));
          R.child(R.slot($, "arr"), "newrpdec").value = (R.num(100) - R.num(R.at(R.at(R.at(R.at($.clskl, $.club), "sk1"), R.add($.sk1lv, 1)), 3)));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      } else if (R.bool((R.bool(R.eq($.club, 19)) && R.bool(R.eq($.kind, 2))))) {
        R.child(R.slot($, "arr"), "lv").value = R.copy($.sk2lv);
        R.child(R.slot($, "arr"), "rpdmgr").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), $.sk2lv), 1));
        if (R.bool((R.cmp($.sk2lv, 6) < 0))) {
          R.child(R.slot($, "arr"), "nextlv").value = R.add($.sk2lv, 1);
          R.child(R.slot($, "arr"), "cost").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 0));
          R.child(R.slot($, "arr"), "newrpdmgr").value = R.copy(R.at(R.at(R.at(R.at($.clskl, $.club), "sk2"), R.add($.sk2lv, 1)), 1));
        } else {
          R.child(R.slot($, "arr"), "nextlv").value = (-R.num(1));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("getclubavd", function rule_getclubavd(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr","club"], [0]);
    try {
      R.child(R.slot($, "arr"), "learn1").value = 0;
      R.child(R.slot($, "arr"), "learn2").value = 0;
      if (R.bool(R.eq($.club, 1))) {
        R.child(R.slot($, "arr"), "learn1").value = 1;
        R.child(R.slot($, "arr"), "learn2").value = 2;
      } else if (R.bool(R.eq($.club, 2))) {
        R.child(R.slot($, "arr"), "learn1").value = 3;
        R.child(R.slot($, "arr"), "learn2").value = 4;
      } else if (R.bool(R.eq($.club, 3))) {
        R.child(R.slot($, "arr"), "learn1").value = 7;
        R.child(R.slot($, "arr"), "learn2").value = 8;
      } else if (R.bool(R.eq($.club, 4))) {
        R.child(R.slot($, "arr"), "learn1").value = 5;
        R.child(R.slot($, "arr"), "learn2").value = 6;
      } else if (R.bool(R.eq($.club, 5))) {
        R.child(R.slot($, "arr"), "learn1").value = 9;
        R.child(R.slot($, "arr"), "learn2").value = 10;
      } else if (R.bool(R.eq($.club, 6))) {
        R.child(R.slot($, "arr"), "learn1").value = 11;
        R.child(R.slot($, "arr"), "learn2").value = 12;
      } else if (R.bool(R.eq($.club, 9))) {
        R.child(R.slot($, "arr"), "learn1").value = 13;
      } else if (R.bool(R.eq($.club, 19))) {
        R.child(R.slot($, "arr"), "learn1").value = 14;
        R.child(R.slot($, "arr"), "learn2").value = 15;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("getck", function rule_getck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["x","c","k"], [1,2]);
    try {
      $.c1 = c.table("BUFFALO/game/clubskills.func","c1");
      $.k1 = c.table("BUFFALO/game/clubskills.func","k1");
      $.c = R.copy(R.at($.c1, $.x));
      $.k = R.copy(R.at($.k1, $.x));
      return null;
    } finally { R.release($); }
  });
  c.declare("getlearnt", function rule_getlearnt(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr","club","skills"], [0]);
    try {
      if (R.bool((R.bool(!R.eq($.club, 18)) && R.bool(!R.eq($.club, 98))))) {
        c.f.getclubavd(R.slot($, "arr"), $.club);
      } else {
        $.learn1 = R.int(R.arithmetic(R.int(R.arithmetic($.skills, "/", 100)), "/", 16));
        $.learn2 = R.arithmetic(R.int(R.arithmetic($.skills, "/", 100)), "%", 16);
        R.child(R.slot($, "arr"), "learn1").value = R.copy($.learn1);
        R.child(R.slot($, "arr"), "learn2").value = R.copy($.learn2);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("calcskills", function rule_calcskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr"], [0]);
    try {
      c.f.getskills(R.slot($, "clskl"));
      c.f.get_research_cost(R.slot($, "rcost"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "skills"), R.slot(c.globals, "skills"));
      $.sk1lv = R.arithmetic(R.int(R.arithmetic($.skills, "/", 10)), "%", 10);
      $.sk2lv = R.arithmetic($.skills, "%", 10);
      c.f.getlearnt(R.slot($, "arr"), $.club, $.skills);
      if (R.bool(R.at($.arr, "learn1"))) {
        c.f.getck(R.at($.arr, "learn1"), R.slot($, "c"), R.slot($, "k"));
        c.f.gskill(R.child(R.slot($, "arr"), "sk1"), $.c, $.k, $.sk1lv);
      }
      if (R.bool(R.at($.arr, "learn2"))) {
        c.f.getck(R.at($.arr, "learn2"), R.slot($, "c"), R.slot($, "k"));
        c.f.gskill(R.child(R.slot($, "arr"), "sk2"), $.c, $.k, $.sk2lv);
      }
      if (R.bool(R.eq($.club, 18))) {
        _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 13) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.eq($.i, R.at($.arr, "learn1"))) && R.bool(!R.eq($.i, R.at($.arr, "learn2")))))) {
            R.child(R.slot($, "arr"), (R.str("rs") + R.str($.i))).value = 0;
            R.child(R.slot($, "arr"), (R.str((R.str("rs") + R.str($.i))) + R.str("cost"))).value = R.copy(R.at($.rcost, $.i));
          } else {
            R.child(R.slot($, "arr"), (R.str("rs") + R.str($.i))).value = 1;
          }
        }
        R.child(R.slot($, "arr"), "learn").value = 2;
        if (R.bool(R.at($.arr, "learn1"))) {
          R.increment(R.child(R.slot($, "arr"), "learn"), -1, true);
        }
        if (R.bool(R.at($.arr, "learn2"))) {
          R.increment(R.child(R.slot($, "arr"), "learn"), -1, true);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("upgradeclubskills", function rule_upgradeclubskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["cmd"]);
    try {
      c.f.getskills(R.slot($, "clskl"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "msp"), R.slot(c.globals, "msp"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "skillpoint"), R.slot(c.globals, "skillpoint"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "skills"), R.slot(c.globals, "skills"));
      if (R.bool(R.eq($.cmd, "clubbasic1"))) {
        if (R.bool(R.eq($.club, 17))) {
          R.modify(R.slot($, "log"), ".", "⟪019457⟫<br>");
          return null;
        }
        if (R.bool((R.cmp($.skillpoint, 1) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
          return null;
        } else {
          R.increment(R.slot($, "skillpoint"), -1, true);
          if (R.bool(R.eq($.club, 13))) {
            R.modify(R.slot($, "log"), ".", "⟪001284⟫<span class='lime'>1</span>⟪001283⟫<span class='yellow'>6</span>⟪001062⟫<br>");
            R.modify(R.slot($, "hp"), "+", 6);
            R.modify(R.slot($, "mhp"), "+", 6);
          } else {
            R.modify(R.slot($, "log"), ".", "⟪001284⟫<span class='lime'>1</span>⟪001283⟫<span class='yellow'>3</span>⟪001062⟫<br>");
            R.modify(R.slot($, "hp"), "+", 3);
            R.modify(R.slot($, "mhp"), "+", 3);
          }
        }
      } else if (R.bool(R.eq($.cmd, "clubbasic2"))) {
        if (R.bool(R.eq($.club, 17))) {
          R.modify(R.slot($, "log"), ".", "⟪019457⟫<br>");
          return null;
        }
        if (R.bool((R.cmp($.skillpoint, 1) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
          return null;
        } else {
          R.increment(R.slot($, "skillpoint"), -1, true);
          if (R.bool(R.eq($.club, 14))) {
            R.modify(R.slot($, "log"), ".", "⟪001284⟫<span class='lime'>1</span>⟪001288⟫<span class='yellow'>9</span>⟪001289⟫<span class='yellow'>12</span>⟪001062⟫<br>");
            R.modify(R.slot($, "att"), "+", 9);
            R.modify(R.slot($, "def"), "+", 12);
          } else {
            R.modify(R.slot($, "log"), ".", "⟪001284⟫<span class='lime'>1</span>⟪001288⟫<span class='yellow'>4</span>⟪001289⟫<span class='yellow'>6</span>⟪001062⟫<br>");
            R.modify(R.slot($, "att"), "+", 4);
            R.modify(R.slot($, "def"), "+", 6);
          }
        }
      } else if (R.bool(R.eq($.cmd, "clubbasic3"))) {
        if (R.bool((R.cmp($.skillpoint, 1) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
          return null;
        } else {
          R.increment(R.slot($, "skillpoint"), -1, true);
          R.modify(R.slot($, "log"), ".", "⟪001284⟫<span class='lime'>1</span>⟪019459⟫<br>");
          $.inf = "";
        }
      } else if (R.bool(R.eq(c.f.strpos($.cmd, "clubskill"), 0, true))) {
        c.f.getlearnt(R.slot($, "ac"), $.club, $.skills);
        $.sk1lv = R.arithmetic(R.int(R.arithmetic($.skills, "/", 10)), "%", 10);
        $.sk2lv = R.arithmetic($.skills, "%", 10);
        $.which = 0;
        $.which = R.copy(c.f.intval(c.f.substr($.cmd, 9, 1), 10));
        if (R.bool((R.cmp(c.f.strlen($.cmd), 11) >= 0))) {
          $.which = R.add((R.num($.which) * R.num(10)), c.f.intval(c.f.substr($.cmd, 10, 1), 10));
        }
        if (R.bool((R.bool((R.cmp($.which, 1) < 0)) || R.bool((R.cmp($.which, 15) > 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019460⟫<br>");
          return null;
        }
        if (R.bool((R.bool(!R.eq($.which, R.at($.ac, "learn1"))) && R.bool(!R.eq($.which, R.at($.ac, "learn2")))))) {
          R.modify(R.slot($, "log"), ".", "⟪019461⟫<br>");
          return null;
        }
        if (R.bool(R.eq($.which, R.at($.ac, "learn1")))) {
          if (R.bool(R.eq($.sk1lv, 6))) {
            R.modify(R.slot($, "log"), ".", "⟪019462⟫<br>");
            return null;
          }
          c.f.getck(R.at($.ac, "learn1"), R.slot($, "c"), R.slot($, "k"));
          if (R.bool((R.cmp($.skillpoint, R.at(R.at(R.at(R.at($.clskl, $.c), (R.str("sk") + R.str($.k))), R.add($.sk1lv, 1)), 0)) < 0))) {
            R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
            return null;
          }
          R.modify(R.slot($, "skillpoint"), "-", R.at(R.at(R.at(R.at($.clskl, $.c), (R.str("sk") + R.str($.k))), R.add($.sk1lv, 1)), 0));
          R.modify(R.slot($, "skills"), "+", 10);
          R.modify(R.slot($, "log"), ".", "⟪019463⟫<br>");
        } else {
          if (R.bool(R.eq(R.at($.ac, "learn2"), 0))) {
            R.modify(R.slot($, "log"), ".", "⟪019464⟫<br>");
            return null;
          }
          if (R.bool(R.eq($.sk2lv, 6))) {
            R.modify(R.slot($, "log"), ".", "⟪019462⟫<br>");
            return null;
          }
          c.f.getck(R.at($.ac, "learn2"), R.slot($, "c"), R.slot($, "k"));
          if (R.bool((R.cmp($.skillpoint, R.at(R.at(R.at(R.at($.clskl, $.c), (R.str("sk") + R.str($.k))), R.add($.sk2lv, 1)), 0)) < 0))) {
            R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
            return null;
          }
          R.modify(R.slot($, "skillpoint"), "-", R.at(R.at(R.at(R.at($.clskl, $.c), (R.str("sk") + R.str($.k))), R.add($.sk2lv, 1)), 0));
          R.increment(R.slot($, "skills"), 1, true);
          R.modify(R.slot($, "log"), ".", "⟪019463⟫<br>");
        }
      } else {
        if (R.bool(!R.eq($.club, 18))) {
          R.modify(R.slot($, "log"), ".", "⟪019465⟫<br>");
          return null;
        }
        $.sk1lv = R.arithmetic(R.int(R.arithmetic($.skills, "/", 10)), "%", 10);
        $.sk2lv = R.arithmetic($.skills, "%", 10);
        $.learn1 = R.int(R.arithmetic(R.int(R.arithmetic($.skills, "/", 100)), "/", 16));
        $.learn2 = R.arithmetic(R.int(R.arithmetic($.skills, "/", 100)), "%", 16);
        if (R.bool((R.bool($.learn1) && R.bool($.learn2)))) {
          R.modify(R.slot($, "log"), ".", "⟪019466⟫<br>");
          return null;
        }
        $.which = 0;
        $.which = R.copy(c.f.intval(c.f.substr($.cmd, 7, 1), 10));
        if (R.bool((R.cmp(c.f.strlen($.cmd), 9) >= 0))) {
          $.which = R.add((R.num($.which) * R.num(10)), c.f.intval(c.f.substr($.cmd, 8, 1), 10));
        }
        if (R.bool((R.bool((R.cmp($.which, 1) < 0)) || R.bool((R.cmp($.which, 13) > 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019460⟫<br>");
          return null;
        }
        if (R.bool((R.bool(R.eq($.which, $.learn1)) || R.bool(R.eq($.which, $.learn2))))) {
          R.modify(R.slot($, "log"), ".", "⟪019467⟫<br>");
          return null;
        }
        c.f.get_research_cost(R.slot($, "rcost"));
        if (R.bool((R.cmp($.skillpoint, R.at($.rcost, $.which)) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
          return null;
        }
        R.modify(R.slot($, "skillpoint"), "-", R.at($.rcost, $.which));
        if (R.bool(!R.bool($.learn1))) {
          R.modify(R.slot($, "skills"), "+", (R.num(1600) * R.num($.which)));
        } else {
          R.modify(R.slot($, "skills"), "+", (R.num(100) * R.num($.which)));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("rev_get_clubskill_bonus_hitrate", function rule_rev_get_clubskill_bonus_hitrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 1;
    _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 3)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "K"))))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 3), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 5)) && R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 5), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
      if (R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 12))) {
        R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 12), $[R.str((R.str("b") + R.str($.i)))]), 1), "/", 100))));
      }
    }
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus_imfrate", function rule_rev_get_clubskill_bonus_imfrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 1;
    _loop3: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 6)) && R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
    }
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus_imftime", function rule_rev_get_clubskill_bonus_imftime(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 1;
    _loop4: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 6)) && R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))))) {
        R.modify(R.slot($, "r"), "+", R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 2));
      }
    }
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus_imprate", function rule_rev_get_clubskill_bonus_imprate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 1;
    _loop5: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 4)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "K"))))) {
        R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 4), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100))));
      }
    }
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus", function rule_rev_get_clubskill_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd","att","def"], [6,7]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.att = 0;
      $.def = 0;
      _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 1)) && R.bool(R.eq(R.at($.pd, "wep_kind"), "P"))))) {
          $.dup = (R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 1), $[R.str((R.str("b") + R.str($.i)))]), 1), "/", 100)) * R.num(R.at($.pd, "wepe")));
          if (R.bool((R.cmp($.dup, 2000) > 0))) {
            $.dup = 2000;
          }
          R.modify(R.slot($, "def"), "+", $.dup);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("rev_get_clubskill_bonus_p", function rule_rev_get_clubskill_bonus_p(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd","att","def"], [6,7]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.att = 1;
      $.def = 1;
      _loop7: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 2)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "P"))))) {
          R.modify(R.slot($, "att"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 2), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
          if (R.bool((R.cmp(c.f.rand(0, 99), R.at(R.at(R.at($.clskl, 2), $[R.str((R.str("a") + R.str($.i)))]), 2)) < 0))) {
            R.modify(R.slot($, "def"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 2), $[R.str((R.str("a") + R.str($.i)))]), 3), "/", 100))));
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 8)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "C"))))) {
          R.modify(R.slot($, "att"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 8), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
        }
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 6)) && R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))))) {
          if (R.bool((R.cmp(c.f.rand(0, 99), R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 3)) < 0))) {
            R.modify(R.slot($, "att"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 4), "/", 100)));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("rev_get_clubskill_bonus_fluc", function rule_rev_get_clubskill_bonus_fluc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 0;
    _loop8: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 8)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "C"))))) {
        R.modify(R.slot($, "r"), "+", R.at(R.at(R.at($.clskl, 8), $[R.str((R.str("a") + R.str($.i)))]), 2));
      }
    }
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus_counter", function rule_rev_get_clubskill_bonus_counter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 1;
    _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 7)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "C"))))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 7), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 11))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 11), $[R.str((R.str("a") + R.str($.i)))]), 3), "/", 100)));
      }
      if (R.bool((R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 13)) && R.bool(R.eq(R.at($.pd, "wep_kind"), "F"))))) {
        R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 13), $[R.str((R.str("b") + R.str($.i)))]), 2), "/", 100))));
      }
    }
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus_dmg_rate", function rule_rev_get_clubskill_bonus_dmg_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","pa","bclub","bskl","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.ar = 100;
    _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 14))) {
        R.modify(R.slot($, "ar"), "-", R.at(R.at(R.at($.clskl, 14), $[R.str((R.str("a") + R.str($.i)))]), 1));
      }
    }
    $.br = 100;
    _loop11: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 14))) {
        R.modify(R.slot($, "br"), "-", R.at(R.at(R.at($.clskl, 14), $[R.str((R.str("b") + R.str($.i)))]), 2));
      }
    }
    $.r = (R.num(R.arithmetic(c.f.round((R.num($.ar) * R.num($.br))), "/", 10000)) * R.num(100));
    return $.r;
    return null;
  });
  c.declare("rev_get_clubskill_bonus_dmg_val", function rule_rev_get_clubskill_bonus_dmg_val(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["club","skl","pa","pd"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "learn"), $.club, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.rate = 0;
    _loop12: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.learn, (R.str("learn") + R.str($.i))), 15))) {
        $.rate = R.copy(R.at(R.at(R.at($.clskl, 15), $[R.str((R.str("a") + R.str($.i)))]), 1));
      }
    }
    R.modify(R.slot($, "rate"), "-", c.f.round(R.arithmetic(R.at($.pa, "rp"), "/", 20)));
    if (R.bool((R.cmp($.rate, 0) < 0))) {
      $.rate = 0;
    }
    $.rpdmg = (R.num(R.at($.pd, "rp")) - R.num(R.at($.pa, "rp")));
    $.dice = R.copy(c.f.diceroll(99));
    if (R.bool((R.bool((R.cmp($.rpdmg, 0) > 0)) && R.bool((R.cmp($.dice, $.rate) < 0))))) {
      return $.rpdmg;
    }
    return 0;
    return null;
  });
  c.declare("rev_get_clubskill_rp_dec", function rule_rev_get_clubskill_rp_dec(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","skl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.clb, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.r = 0;
    _loop13: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 14))) {
        $.r = R.copy(R.at(R.at(R.at($.clskl, 14), $[R.str((R.str("a") + R.str($.i)))]), 3));
      }
    }
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_p", function rule_get_clubskill_bonus_p(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2","att","def"], [6,7]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.att = 1;
      $.def = 1;
      _loop14: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 2)) && R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WP"))))) {
          R.modify(R.slot($, "att"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 2), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
          if (R.bool((R.cmp(c.f.rand(0, 99), R.at(R.at(R.at($.clskl, 2), $[R.str((R.str("a") + R.str($.i)))]), 2)) < 0))) {
            R.modify(R.slot($, "def"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 2), $[R.str((R.str("a") + R.str($.i)))]), 3), "/", 100))));
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 8)) && R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WC"))))) {
          R.modify(R.slot($, "att"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 8), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
        }
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 6)) && R.bool((R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WG")) || R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WJ"))))))) {
          if (R.bool((R.cmp(c.f.rand(0, 99), R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 3)) < 0))) {
            R.modify(R.slot($, "att"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 4), "/", 100)));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus", function rule_get_clubskill_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2","att","def"], [6,7]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix2) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix2) + R.str("wepk")))));
      R.alias(R.slot($, R.str((R.str($.prefix2) + R.str("wepe")))), R.slot(c.globals, R.str((R.str($.prefix2) + R.str("wepe")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.att = 0;
      $.def = 0;
      _loop15: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 1)) && R.bool(R.eq($[R.str((R.str($.prefix2) + R.str("wepk")))], "WP"))))) {
          $.dup = (R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 1), $[R.str((R.str("b") + R.str($.i)))]), 1), "/", 100)) * R.num($[R.str((R.str($.prefix2) + R.str("wepe")))]));
          if (R.bool((R.cmp($.dup, 2000) > 0))) {
            $.dup = 2000;
          }
          R.modify(R.slot($, "def"), "+", $.dup);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_hitrate", function rule_get_clubskill_bonus_hitrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2"]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.r = 1;
      _loop16: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 3)) && R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WK"))))) {
          R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 3), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
        }
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 5)) && R.bool((R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WG")) || R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WJ"))))))) {
          R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 5), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
        }
        if (R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 12))) {
          R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 12), $[R.str((R.str("b") + R.str($.i)))]), 1), "/", 100))));
        }
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_imprate", function rule_get_clubskill_bonus_imprate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2"]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.r = 1;
      _loop17: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 4)) && R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WK"))))) {
          R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 4), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100))));
        }
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_imfrate", function rule_get_clubskill_bonus_imfrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2"]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.r = 1;
      _loop18: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 6)) && R.bool((R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WG")) || R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WJ"))))))) {
          R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
        }
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_imftime", function rule_get_clubskill_bonus_imftime(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2"]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.r = 1;
      _loop19: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 6)) && R.bool((R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WG")) || R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WJ"))))))) {
          R.modify(R.slot($, "r"), "+", R.at(R.at(R.at($.clskl, 6), $[R.str((R.str("a") + R.str($.i)))]), 2));
        }
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_fluc", function rule_get_clubskill_bonus_fluc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2"]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.r = 0;
      _loop20: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 8)) && R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WC"))))) {
          R.modify(R.slot($, "r"), "+", R.at(R.at(R.at($.clskl, 8), $[R.str((R.str("a") + R.str($.i)))]), 2));
        }
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_counter", function rule_get_clubskill_bonus_counter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","prefix1","bclub","bskl","prefix2"]);
    try {
      c.f.getskills2(R.slot($, "clskl"));
      R.alias(R.slot($, R.str((R.str($.prefix1) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix1) + R.str("wepk")))));
      R.alias(R.slot($, R.str((R.str($.prefix2) + R.str("wepk")))), R.slot(c.globals, R.str((R.str($.prefix2) + R.str("wepk")))));
      c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
      c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
      $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
      $.a2 = R.arithmetic($.askl, "%", 10);
      $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
      $.b2 = R.arithmetic($.bskl, "%", 10);
      $.r = 1;
      _loop21: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 7)) && R.bool(R.eq($[R.str((R.str($.prefix1) + R.str("wepk")))], "WC"))))) {
          R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 7), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
        }
        if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 11))) {
          R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 11), $[R.str((R.str("a") + R.str($.i)))]), 3), "/", 100)));
        }
        if (R.bool((R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 13)) && R.bool(R.eq($[R.str((R.str($.prefix2) + R.str("wepk")))], "WF"))))) {
          R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 13), $[R.str((R.str("b") + R.str($.i)))]), 2), "/", 100))));
        }
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clubskill_bonus_hide", function rule_get_clubskill_bonus_hide(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","skl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.clb, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.r = 1;
    _loop22: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 9))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 9), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 11))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 11), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
    }
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_active", function rule_get_clubskill_bonus_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","bclub","bskl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.r = 1;
    _loop23: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 9))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 9), $[R.str((R.str("a") + R.str($.i)))]), 2), "/", 100)));
      }
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 11))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 11), $[R.str((R.str("a") + R.str($.i)))]), 2), "/", 100)));
      }
      if (R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 9))) {
        R.modify(R.slot($, "r"), "/", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 9), $[R.str((R.str("b") + R.str($.i)))]), 2), "/", 100)));
      }
      if (R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 11))) {
        R.modify(R.slot($, "r"), "/", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 11), $[R.str((R.str("b") + R.str($.i)))]), 2), "/", 100)));
      }
    }
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_escrate", function rule_get_clubskill_bonus_escrate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","skl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.clb, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.r = 1;
    _loop24: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 10))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 10), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100)));
      }
    }
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_reuse", function rule_get_clubskill_bonus_reuse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","skl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.clb, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.r = 1;
    _loop25: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 10))) {
        R.modify(R.slot($, "r"), "*", R.add(1, R.arithmetic(R.at(R.at(R.at($.clskl, 10), $[R.str((R.str("a") + R.str($.i)))]), 2), "/", 100)));
      }
    }
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_spd", function rule_get_clubskill_bonus_spd(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","skl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.clb, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.r = 1;
    _loop26: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq($.clb, 9))) {
        R.modify(R.slot($, "r"), "*", (R.num(1) - R.num(R.arithmetic(R.at(R.at(R.at($.clskl, 13), $[R.str((R.str("a") + R.str($.i)))]), 1), "/", 100))));
      }
    }
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_dmg_rate", function rule_get_clubskill_bonus_dmg_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["aclub","askl","bclub","bskl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.aclub, $.askl);
    c.f.getlearnt(R.slot($, "blearn"), $.bclub, $.bskl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.askl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.askl, "%", 10);
    $.b1 = R.arithmetic(R.int(R.arithmetic($.bskl, "/", 10)), "%", 10);
    $.b2 = R.arithmetic($.bskl, "%", 10);
    $.ar = 100;
    _loop27: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 14))) {
        R.modify(R.slot($, "ar"), "-", R.at(R.at(R.at($.clskl, 14), $[R.str((R.str("a") + R.str($.i)))]), 1));
      }
    }
    $.br = 100;
    _loop28: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.blearn, (R.str("learn") + R.str($.i))), 14))) {
        R.modify(R.slot($, "br"), "-", R.at(R.at(R.at($.clskl, 14), $[R.str((R.str("b") + R.str($.i)))]), 2));
      }
    }
    $.r = R.arithmetic(c.f.round((R.num($.ar) * R.num($.br))), "/", 10000);
    return $.r;
    return null;
  });
  c.declare("get_clubskill_bonus_dmg_val", function rule_get_clubskill_bonus_dmg_val(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["club","skl","rp","w_rp"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "learn"), $.club, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.rate = 0;
    _loop29: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.learn, (R.str("learn") + R.str($.i))), 15))) {
        $.rate = R.copy(R.at(R.at(R.at($.clskl, 15), $[R.str((R.str("a") + R.str($.i)))]), 1));
      }
    }
    R.modify(R.slot($, "rate"), "-", c.f.round(R.arithmetic($.rp, "/", 20)));
    if (R.bool((R.cmp($.rate, 0) < 0))) {
      $.rate = 0;
    }
    $.rpdmg = (R.num($.w_rp) - R.num($.rp));
    if (R.bool((R.bool((R.cmp($.rpdmg, 0) > 0)) && R.bool((R.cmp(c.f.rand(0, 99), $.rate) < 0))))) {
      return $.rpdmg;
    }
    return 0;
    return null;
  });
  c.declare("get_clubskill_rp_dec", function rule_get_clubskill_rp_dec(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","skl"]);
    c.f.getskills2(R.slot($, "clskl"));
    c.f.getlearnt(R.slot($, "alearn"), $.clb, $.skl);
    $.a1 = R.arithmetic(R.int(R.arithmetic($.skl, "/", 10)), "%", 10);
    $.a2 = R.arithmetic($.skl, "%", 10);
    $.r = 0;
    _loop30: for (($.i = 1); R.bool(((R.cmp($.i, 2) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.eq(R.at($.alearn, (R.str("learn") + R.str($.i))), 14))) {
        $.r = R.copy(R.at(R.at(R.at($.clskl, 14), $[R.str((R.str("a") + R.str($.i)))]), 3));
      }
    }
    return $.r;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
