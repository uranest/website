export type VersionRow = {
  name: string;
  kind: string;
  tag: string;
  commit: string;
  head: string;
  date: string;
  repo: string;
};

export type HistoryCommit = {
  sha: string;
  date: string;
  message: string;
  url: string;
};

export type HistoryRepo = {
  name: string;
  kind: string;
  repo: string;
  commits: HistoryCommit[];
};

export const VERSIONS: VersionRow[] = [
  {
    "name": "ura",
    "kind": "compiler",
    "tag": "0.5.0",
    "commit": "c86e660",
    "head": "ba3f520",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/ura"
  },
  {
    "name": "core",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "8c98be9",
    "head": "8c98be9",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/core"
  },
  {
    "name": "cstd",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "dce1aff",
    "head": "dce1aff",
    "date": "2026-12-23",
    "repo": "https://github.com/uranest/cstd"
  },
  {
    "name": "json",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "718907b",
    "head": "718907b",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/json"
  },
  {
    "name": "http",
    "kind": "library",
    "tag": "0.0.2",
    "commit": "b0360eb",
    "head": "b0360eb",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/http"
  },
  {
    "name": "db",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "7aeffa7",
    "head": "7aeffa7",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/db"
  },
  {
    "name": "sqlite",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "1276b32",
    "head": "1276b32",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/sqlite"
  },
  {
    "name": "postgres",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "19fd7ef",
    "head": "19fd7ef",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/postgres"
  },
  {
    "name": "clickhouse",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "3408425",
    "head": "3408425",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/clickhouse"
  },
  {
    "name": "orm",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "ec75156",
    "head": "ec75156",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/orm"
  },
  {
    "name": "mongo",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "ca96439",
    "head": "ca96439",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/mongo"
  },
  {
    "name": "docker",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "e866246",
    "head": "e866246",
    "date": "2026-12-22",
    "repo": "https://github.com/uranest/docker"
  },
  {
    "name": "graphics",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "62b466c",
    "head": "62b466c",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/graphics"
  },
  {
    "name": "vulkan",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "60f3cd6",
    "head": "60f3cd6",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/vulkan"
  },
  {
    "name": "opencl",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "680d6f7",
    "head": "680d6f7",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/opencl"
  },
  {
    "name": "cuda",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "4793dff",
    "head": "4793dff",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/cuda"
  },
  {
    "name": "gpu",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "ad1779c",
    "head": "ad1779c",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/gpu"
  },
  {
    "name": "ai",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "1b2ad7f",
    "head": "1b2ad7f",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/ai"
  },
  {
    "name": "llama",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "6da0c3b",
    "head": "6da0c3b",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/llama"
  },
  {
    "name": "llvm",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "afedfb7",
    "head": "afedfb7",
    "date": "2026-12-23",
    "repo": "https://github.com/uranest/llvm"
  },
  {
    "name": "test",
    "kind": "library",
    "tag": "0.0.1",
    "commit": "a05a8e4",
    "head": "a05a8e4",
    "date": "2026-12-23",
    "repo": "https://github.com/uranest/test"
  },
  {
    "name": "agent",
    "kind": "guides",
    "tag": "0.0.1",
    "commit": "e4335aa",
    "head": "e4335aa",
    "date": "2026-12-24",
    "repo": "https://github.com/uranest/agent"
  }
];

export const HISTORY: HistoryRepo[] = [
  {
    "name": "ura",
    "kind": "compiler",
    "repo": "https://github.com/uranest/ura",
    "commits": [
      {
        "sha": "ba3f520",
        "date": "2026-12-24",
        "message": "Merge pull request #24 from uranest/fix/rerecord-http-0.0.2",
        "url": "https://github.com/uranest/ura/commit/ba3f5204fe52eea82a7c42436a9eafae6f3d8cbe"
      },
      {
        "sha": "5d82e19",
        "date": "2026-12-24",
        "message": "0.5.0: Re-record the HTTP tests for package 0.0.2.",
        "url": "https://github.com/uranest/ura/commit/5d82e197630525571c5d54def9baacf54bb3e764"
      },
      {
        "sha": "4c9add5",
        "date": "2026-12-24",
        "message": "Merge pull request #22 from uranest/readme-tools",
        "url": "https://github.com/uranest/ura/commit/4c9add560bdf60d09eccb9cf15a454f9aa9a5b0a"
      },
      {
        "sha": "3d0138a",
        "date": "2026-12-24",
        "message": "0.5.0: Call the installable packages tools, and the apps built with them projects.",
        "url": "https://github.com/uranest/ura/commit/3d0138a50346ab2641a0d1f50a89e9ac195206e6"
      },
      {
        "sha": "d63d964",
        "date": "2026-12-24",
        "message": "Merge pull request #21 from uranest/dev",
        "url": "https://github.com/uranest/ura/commit/d63d9649280e5f5b417d25e9ccbaab377bc4e50a"
      },
      {
        "sha": "a26cc57",
        "date": "2026-12-23",
        "message": "0.5.0: Record the core, cstd, and llvm commits currently locked by the rewrite compiler.",
        "url": "https://github.com/uranest/ura/commit/a26cc5739cd138d96b52504d73f8bda8908dbf88"
      },
      {
        "sha": "3818b94",
        "date": "2026-12-23",
        "message": "0.5.0: Match the rewrite to the C checks for not, empty structs, unpack, and format strings, and say that make installs a missing C library.",
        "url": "https://github.com/uranest/ura/commit/3818b94af38d37fe2fcc1733131335958d817327"
      },
      {
        "sha": "e743a7d",
        "date": "2026-12-23",
        "message": "Merge pull request #20 from uranest/dev",
        "url": "https://github.com/uranest/ura/commit/e743a7de3e4ef8cd3f38ad1bc1e31859ad8d7a41"
      },
      {
        "sha": "7498d29",
        "date": "2026-12-23",
        "message": "0.5.0: Install editors from the editors repo or the site bundle, and point the README at the current packages.",
        "url": "https://github.com/uranest/ura/commit/7498d2960d92e2f041a618d2d71bf92bb7e4e670"
      },
      {
        "sha": "d402179",
        "date": "2026-12-23",
        "message": "Merge pull request #19 from uranest/dev",
        "url": "https://github.com/uranest/ura/commit/d4021799c7f3f6b58233abb701680fd56425f623"
      },
      {
        "sha": "c86e660",
        "date": "2026-12-23",
        "message": "0.5.0: Return 0 from a void main, and install each package at its newest tag.",
        "url": "https://github.com/uranest/ura/commit/c86e660b97952c95aa48f3f2e0ba3c89971d8600"
      },
      {
        "sha": "384e05e",
        "date": "2026-12-23",
        "message": "0.5.0: Go back to installing a package at its version tag or main, and only recording the commit in ura.lock: nothing reads it.",
        "url": "https://github.com/uranest/ura/commit/384e05e7db5b6472c60f5cbced0ca92d960e3137"
      }
    ]
  },
  {
    "name": "core",
    "kind": "library",
    "repo": "https://github.com/uranest/core",
    "commits": [
      {
        "sha": "8c98be9",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/core/commit/8c98be918cfb162972a4705c08804028f311c816"
      },
      {
        "sha": "5aa08ab",
        "date": "2026-12-24",
        "message": "Rename File::new to File::create and add io::fatal.",
        "url": "https://github.com/uranest/core/commit/5aa08ab8b3d2fce510d693171109093b36b28d40"
      },
      {
        "sha": "4bd1162",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/core/commit/4bd116294ed4e663d7236090392460f8b670b771"
      },
      {
        "sha": "3c07fd5",
        "date": "2026-12-23",
        "message": "Send without SIGPIPE, read a socket's peer address, and watch for writable sockets.",
        "url": "https://github.com/uranest/core/commit/3c07fd51a284e02050c5401bf09a705d5ddfd268"
      },
      {
        "sha": "cc06c40",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/core/commit/cc06c400e2a479b1b24776fd76a410b0b9f7e938"
      },
      {
        "sha": "e7785a0",
        "date": "2026-12-22",
        "message": "Add path helpers, process spawn, and String.startsAt.",
        "url": "https://github.com/uranest/core/commit/e7785a0cb32a4888a7350274d0eef667e146e820"
      },
      {
        "sha": "02e142a",
        "date": "2026-12-21",
        "message": "Add arenas, threads, watches, and faster string copies.",
        "url": "https://github.com/uranest/core/commit/02e142a961780a289707bd9eb8067b6bfb71ce75"
      },
      {
        "sha": "3a00a3f",
        "date": "2026-12-21",
        "message": "Point the pacman demo at ura-pacman.",
        "url": "https://github.com/uranest/core/commit/3a00a3ffa2823b10e799ad6d643629fbe3caea1e"
      },
      {
        "sha": "0d9dc92",
        "date": "2026-12-21",
        "message": "Add map keys, fs isFile/isDir, and list the apps that use core.",
        "url": "https://github.com/uranest/core/commit/0d9dc9202d50d1f720830ed49a2883a7b2af8aca"
      },
      {
        "sha": "0f3bd4c",
        "date": "2026-12-21",
        "message": "Add String.to<T>(), fold OS modules into core, and rename constructors to new.",
        "url": "https://github.com/uranest/core/commit/0f3bd4c52e6ba2327e2d6d89bc8bde3cf75553b8"
      },
      {
        "sha": "47ff978",
        "date": "2026-12-20",
        "message": "Bind allocation results from the match.",
        "url": "https://github.com/uranest/core/commit/47ff97845b485a043cd2d57bca9d27a9305df561"
      },
      {
        "sha": "23d520a",
        "date": "2026-12-20",
        "message": "Move core onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/core/commit/23d520a59617d45fc2f8fa00193fd0308af76322"
      }
    ]
  },
  {
    "name": "cstd",
    "kind": "library",
    "repo": "https://github.com/uranest/cstd",
    "commits": [
      {
        "sha": "dce1aff",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/cstd/commit/dce1aff9fd0b5c8cfbd7e63207141ac8755309e4"
      },
      {
        "sha": "114d25c",
        "date": "2026-12-23",
        "message": "Add MSG_NOSIGNAL, SO_NOSIGPIPE and getpeername for sockets.",
        "url": "https://github.com/uranest/cstd/commit/114d25cc57ace8cd1bdacc78363feee128981ebf"
      },
      {
        "sha": "ab44ca1",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/cstd/commit/ab44ca1835950f1bbff5e51b1318529359d7bf56"
      },
      {
        "sha": "68116e3",
        "date": "2026-12-22",
        "message": "Bind realpath on non-Windows so core can resolve paths.",
        "url": "https://github.com/uranest/cstd/commit/68116e3a710cfae93db4586b1981ce24c60ac0b8"
      },
      {
        "sha": "59caf59",
        "date": "2026-12-21",
        "message": "Add unix file IO helpers.",
        "url": "https://github.com/uranest/cstd/commit/59caf597ee480ffca71551db89fb5c7eac761dbb"
      },
      {
        "sha": "ece0934",
        "date": "2026-12-21",
        "message": "List the apps that use cstd.",
        "url": "https://github.com/uranest/cstd/commit/ece09340abc463fd3786162e7388ff401a9ba16b"
      },
      {
        "sha": "e6cb958",
        "date": "2026-12-21",
        "message": "Point the README at the demo repos.",
        "url": "https://github.com/uranest/cstd/commit/e6cb958e7e562a6ef5e49295d04d25262030c5aa"
      },
      {
        "sha": "8a53c8e",
        "date": "2026-12-20",
        "message": "Move cstd onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/cstd/commit/8a53c8e78aeacbda0e56e18f0e8d29f55e63216d"
      },
      {
        "sha": "5c67222",
        "date": "2026-12-18",
        "message": "docs: add README",
        "url": "https://github.com/uranest/cstd/commit/5c67222bacbfb01439f4419f363eb1eccc8ac017"
      },
      {
        "sha": "d120ae2",
        "date": "2026-12-17",
        "message": "feat: add cstd/windows.ura",
        "url": "https://github.com/uranest/cstd/commit/d120ae2827c9cde56ec0d413ad35836c9e9c31ed"
      },
      {
        "sha": "772f452",
        "date": "2026-12-16",
        "message": "feat: add cstd/wchar.ura",
        "url": "https://github.com/uranest/cstd/commit/772f452c3147adfea2063de37e7225a75bdfd4cc"
      },
      {
        "sha": "69066af",
        "date": "2026-12-15",
        "message": "feat: add cstd/wait.ura",
        "url": "https://github.com/uranest/cstd/commit/69066af4652d3687ec25ddeb51fc88791aae0ce4"
      }
    ]
  },
  {
    "name": "json",
    "kind": "library",
    "repo": "https://github.com/uranest/json",
    "commits": [
      {
        "sha": "718907b",
        "date": "2026-12-24",
        "message": "Read any JSON value as text with asString.",
        "url": "https://github.com/uranest/json/commit/718907b7c8a59b298f4a153ddf6f59a12318bf8b"
      },
      {
        "sha": "6d3687b",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/json/commit/6d3687baecba2218775b978c45e2baa14d1a3112"
      },
      {
        "sha": "77e5d06",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/json/commit/77e5d0695f9598f574167cd8832525ee2961ff7b"
      },
      {
        "sha": "ecf34c5",
        "date": "2026-12-22",
        "message": "Nest JsonKind under the Json module.",
        "url": "https://github.com/uranest/json/commit/ecf34c5076d8f6cda7c25138bb8b0282e26d5d05"
      },
      {
        "sha": "b900198",
        "date": "2026-12-21",
        "message": "Add direct JSON writers and safer field reads.",
        "url": "https://github.com/uranest/json/commit/b900198d3c01d6d15dc39fffc1f5797595881cad"
      },
      {
        "sha": "64f035e",
        "date": "2026-12-21",
        "message": "Give the README a header and the Atelier link.",
        "url": "https://github.com/uranest/json/commit/64f035e6667879ca1ead958907ead1894baee23b"
      },
      {
        "sha": "dea41f0",
        "date": "2026-12-21",
        "message": "Flatten JSON match cases and drop the old make constructors.",
        "url": "https://github.com/uranest/json/commit/dea41f0b0f243f3cedd085e0152b0307fe1a9daf"
      },
      {
        "sha": "d05f635",
        "date": "2026-12-21",
        "message": "Rename JSON constructors to new and flatten match cases.",
        "url": "https://github.com/uranest/json/commit/d05f6359a3ffac2417cb7cb21ca8dc39b476412f"
      },
      {
        "sha": "648df5f",
        "date": "2026-12-20",
        "message": "Bind parsed JSON values from the match.",
        "url": "https://github.com/uranest/json/commit/648df5f79136636263efa5a239f031e4c58cd9a8"
      },
      {
        "sha": "06d85ab",
        "date": "2026-12-20",
        "message": "Add the current folder layout for this package.",
        "url": "https://github.com/uranest/json/commit/06d85abfb33c5973152e966608f87012b6b7e30e"
      }
    ]
  },
  {
    "name": "http",
    "kind": "library",
    "repo": "https://github.com/uranest/http",
    "commits": [
      {
        "sha": "b0360eb",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/http/commit/b0360ebe559567ba244699e8b0d83994f15a5afe"
      },
      {
        "sha": "d02e378",
        "date": "2026-12-24",
        "message": "Handle a failed Http listen with io::fatal.",
        "url": "https://github.com/uranest/http/commit/d02e378a6620b1a52989cbcfbe2c0ff4a57b2173"
      },
      {
        "sha": "94f57e0",
        "date": "2026-12-24",
        "message": "Add urlEncode beside urlDecode.",
        "url": "https://github.com/uranest/http/commit/94f57e056936406d78f1d2fe4a96d345e40eed3a"
      },
      {
        "sha": "ce55f80",
        "date": "2026-12-24",
        "message": "Show spaced handlers with Req and Res, and mark the package 0.0.2.",
        "url": "https://github.com/uranest/http/commit/ce55f8001d7a463b25fefda320794baef60fab94"
      },
      {
        "sha": "0efdea9",
        "date": "2026-12-24",
        "message": "Shorten the README and let json replies follow the response status.",
        "url": "https://github.com/uranest/http/commit/0efdea976a0a8ad64188e1fa2a44d246c21e9ffd"
      },
      {
        "sha": "d394380",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/http/commit/d39438009dcaebbea2fee48a8834aee4a726825e"
      },
      {
        "sha": "819368e",
        "date": "2026-12-23",
        "message": "Re-record the demo with spaced-out code and a narrower file tree.",
        "url": "https://github.com/uranest/http/commit/819368eb395dc102950ec828b53b78cddcce1f18"
      },
      {
        "sha": "5d989ba",
        "date": "2026-12-23",
        "message": "Link the demo video from a still frame, since GitHub drops video tags in READMEs.",
        "url": "https://github.com/uranest/http/commit/5d989ba304172ad4c1cdc75c8c10040a13b4ee18"
      },
      {
        "sha": "8b91cbe",
        "date": "2026-12-23",
        "message": "Show a one-minute video of a tasks backend built on http.",
        "url": "https://github.com/uranest/http/commit/8b91cbe4a74fc468da2f3063b4e93acf67888f4c"
      },
      {
        "sha": "b6c739b",
        "date": "2026-12-23",
        "message": "Pin the core and cstd commits that add the socket calls the server needs.",
        "url": "https://github.com/uranest/http/commit/b6c739b9828f88220af69595f1ef9637e76e68f3"
      },
      {
        "sha": "233a9e8",
        "date": "2026-12-22",
        "message": "Frame requests strictly, cap heads, bodies and slow peers, stop header injection, hash passwords with PBKDF2, and test it all.",
        "url": "https://github.com/uranest/http/commit/233a9e866c067029642565b649a16e2b4c127db0"
      },
      {
        "sha": "797e534",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/http/commit/797e534b6ff1517815a030c9621926b776286035"
      }
    ]
  },
  {
    "name": "db",
    "kind": "library",
    "repo": "https://github.com/uranest/db",
    "commits": [
      {
        "sha": "7aeffa7",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/db/commit/7aeffa7bd6234406b22eb3b0d3ce9a1252d826de"
      },
      {
        "sha": "677a75e",
        "date": "2026-12-24",
        "message": "Open and close the db facade with open and close.",
        "url": "https://github.com/uranest/db/commit/677a75e6049722fb606696582583529877ff6860"
      },
      {
        "sha": "74a5ef2",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/db/commit/74a5ef20a4d86ea312539ba119268b567e0692c7"
      },
      {
        "sha": "95b3e16",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/db/commit/95b3e165425238a8533b1bf26472d68cea88b3a9"
      },
      {
        "sha": "1a58c26",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/db/commit/1a58c2630483d03bc6e18678bb01827fc9f50ae7"
      },
      {
        "sha": "43858c2",
        "date": "2026-12-22",
        "message": "Nest Driver, Query, and Migrate under Db.",
        "url": "https://github.com/uranest/db/commit/43858c2b5ee087fdbeb431ee80f201d236c35c73"
      },
      {
        "sha": "73ed626",
        "date": "2026-12-21",
        "message": "Add driver run helpers and migrations.",
        "url": "https://github.com/uranest/db/commit/73ed626d953972ec801d8a3cede74ecbf4a0c960"
      },
      {
        "sha": "3b36239",
        "date": "2026-12-21",
        "message": "Install sqlite and postgres C libraries from make.",
        "url": "https://github.com/uranest/db/commit/3b36239ca55f0fb1afdf87d1c6d8513016a42d71"
      },
      {
        "sha": "48770d4",
        "date": "2026-12-21",
        "message": "Add chained queries and list Atelier as a user.",
        "url": "https://github.com/uranest/db/commit/48770d448590f173c6f046504c0c7191351c84db"
      },
      {
        "sha": "e10e0c3",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/db/commit/e10e0c3fe5771a41f9bfa5a8d629444c6d4674b9"
      },
      {
        "sha": "a250325",
        "date": "2026-12-20",
        "message": "Connect Postgres with Login and add bound SQL parameters.",
        "url": "https://github.com/uranest/db/commit/a250325c3b3442120ebed8c531881a1a3df38a65"
      },
      {
        "sha": "5eafc95",
        "date": "2026-12-20",
        "message": "Move this package onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/db/commit/5eafc950d76091863a0ead72ce90b0d15d749528"
      }
    ]
  },
  {
    "name": "sqlite",
    "kind": "library",
    "repo": "https://github.com/uranest/sqlite",
    "commits": [
      {
        "sha": "1276b32",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/sqlite/commit/1276b32f75cf0cae022e0c4dedcecebb22fb16fe"
      },
      {
        "sha": "39175d8",
        "date": "2026-12-24",
        "message": "Bind Sqlite::open in the README sample.",
        "url": "https://github.com/uranest/sqlite/commit/39175d809aa4536fd0488b14e30b684a669c579b"
      },
      {
        "sha": "133d1ed",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/sqlite/commit/133d1edde37f7112c16f0ed5547cb9de727c97ff"
      },
      {
        "sha": "f6dfe1e",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/sqlite/commit/f6dfe1e70e3d4f1f9d4c0c98030addeeaaa8b47a"
      },
      {
        "sha": "8dce84f",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/sqlite/commit/8dce84f592ad267dc3ceea70237519c5eae6cfbf"
      },
      {
        "sha": "89c7b6a",
        "date": "2026-12-22",
        "message": "Nest Row and Rows under Sqlite, including the missing-library stub.",
        "url": "https://github.com/uranest/sqlite/commit/89c7b6a655b04f2475dea4f3df4d260be1d10072"
      },
      {
        "sha": "cdbd581",
        "date": "2026-12-21",
        "message": "Cache statements, use WAL, and keep read connections.",
        "url": "https://github.com/uranest/sqlite/commit/cdbd581c8fdd05970558f0c11ac93ae7f6b7f951"
      },
      {
        "sha": "17c5631",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/sqlite/commit/17c56316799d5e106d348af5b15d8acba147a0eb"
      },
      {
        "sha": "d74112a",
        "date": "2026-12-21",
        "message": "List Atelier as a sqlite user.",
        "url": "https://github.com/uranest/sqlite/commit/d74112a155fb3c094f224d11a31de89d710b9405"
      },
      {
        "sha": "2ded79f",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/sqlite/commit/2ded79f2f2efd99da3ed5dd70907e4847cf6435e"
      },
      {
        "sha": "0d8956a",
        "date": "2026-12-20",
        "message": "Add bound statement parameters and bind query rows from the match.",
        "url": "https://github.com/uranest/sqlite/commit/0d8956a3c89aeea7926a9f35cedd5f0eba9b39a4"
      },
      {
        "sha": "7301e1b",
        "date": "2026-12-20",
        "message": "Move sqlite onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/sqlite/commit/7301e1b5a4e307826fbbae19ca8d7e36a8bd7694"
      }
    ]
  },
  {
    "name": "postgres",
    "kind": "library",
    "repo": "https://github.com/uranest/postgres",
    "commits": [
      {
        "sha": "19fd7ef",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/postgres/commit/19fd7ef49c3199eae513a0c25171a126bf1b2a92"
      },
      {
        "sha": "696de4a",
        "date": "2026-12-24",
        "message": "Bind Postgres::open in the README sample.",
        "url": "https://github.com/uranest/postgres/commit/696de4a565af9b54930c88ad0129a05a85f6f52c"
      },
      {
        "sha": "77b5d63",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/postgres/commit/77b5d639577fb2294ec5769fed03bdf36f8b943c"
      },
      {
        "sha": "4ad829f",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/postgres/commit/4ad829f030288497c7cddccf7ad8528760e3d365"
      },
      {
        "sha": "56ec545",
        "date": "2026-12-22",
        "message": "Nest Login under the Postgres module.",
        "url": "https://github.com/uranest/postgres/commit/56ec545582f1ea53dbb4216db186541c5e528f4d"
      },
      {
        "sha": "b647857",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/postgres/commit/b647857f2fc41b7b4344b8e0778a9aea497e642a"
      },
      {
        "sha": "55fa16c",
        "date": "2026-12-21",
        "message": "List apps that use this driver.",
        "url": "https://github.com/uranest/postgres/commit/55fa16ccc20acb3dbd848e0083819914ccb31d9d"
      },
      {
        "sha": "fb1da52",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/postgres/commit/fb1da52672009f69b8c97403297e3a032b1b404a"
      },
      {
        "sha": "e8212a5",
        "date": "2026-12-20",
        "message": "Open with a Login struct and add bound query parameters.",
        "url": "https://github.com/uranest/postgres/commit/e8212a5d96e6023be031e004f0a8465fd657d6f5"
      },
      {
        "sha": "c965be3",
        "date": "2026-12-20",
        "message": "Add the current folder layout for this package.",
        "url": "https://github.com/uranest/postgres/commit/c965be334991a365df064ca7aa6c75167afc8e33"
      }
    ]
  },
  {
    "name": "clickhouse",
    "kind": "library",
    "repo": "https://github.com/uranest/clickhouse",
    "commits": [
      {
        "sha": "3408425",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/clickhouse/commit/34084259bd05633915af9bcb33b19714b9482dc6"
      },
      {
        "sha": "cfe38bd",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/clickhouse/commit/cfe38bd7dd178bbccabd037fb88106a569d18836"
      },
      {
        "sha": "7d5d4e1",
        "date": "2026-12-24",
        "message": "Bind Clickhouse::open in the README sample.",
        "url": "https://github.com/uranest/clickhouse/commit/7d5d4e13d607f9a42e6a6813bb5d5ffdf54ff3d5"
      },
      {
        "sha": "6fb693b",
        "date": "2026-12-24",
        "message": "Document the ClickHouse package.",
        "url": "https://github.com/uranest/clickhouse/commit/6fb693b3d723978222d78fbf398fdb9f835b1556"
      },
      {
        "sha": "9dc6510",
        "date": "2026-12-24",
        "message": "Check one query when ClickHouse credentials are set.",
        "url": "https://github.com/uranest/clickhouse/commit/9dc6510a41185881f618060dd8d450f491d76efc"
      },
      {
        "sha": "aa0d514",
        "date": "2026-12-24",
        "message": "Run exec and query against ClickHouse.",
        "url": "https://github.com/uranest/clickhouse/commit/aa0d514aabd9c930b97a47348ee6ccfc18ec38d4"
      },
      {
        "sha": "b933e11",
        "date": "2026-12-24",
        "message": "Open a ClickHouse connection over HTTP.",
        "url": "https://github.com/uranest/clickhouse/commit/b933e11e909003d1b75108f4717bf93285e0cd0a"
      },
      {
        "sha": "b896c8f",
        "date": "2026-12-24",
        "message": "Add the ClickHouse login fields.",
        "url": "https://github.com/uranest/clickhouse/commit/b896c8f7a52d61bf9b2d6f259cf3afdfcc1a206a"
      },
      {
        "sha": "e576132",
        "date": "2026-12-24",
        "message": "Lock the HTTP and JSON packages this driver needs.",
        "url": "https://github.com/uranest/clickhouse/commit/e57613220813eb13ea995aa5cefddf5a8c099dae"
      },
      {
        "sha": "a103905",
        "date": "2026-12-24",
        "message": "Ignore local package links and build files.",
        "url": "https://github.com/uranest/clickhouse/commit/a1039057daf1a58935b67b0816fd642541a61766"
      }
    ]
  },
  {
    "name": "orm",
    "kind": "library",
    "repo": "https://github.com/uranest/orm",
    "commits": [
      {
        "sha": "ec75156",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/orm/commit/ec75156e126594f79d69967eab4e7afe2ad66b83"
      },
      {
        "sha": "eadd09d",
        "date": "2026-12-24",
        "message": "Open the orm store with open instead of connect.",
        "url": "https://github.com/uranest/orm/commit/eadd09da9fb9c6162e80cfd724fd4740233b089f"
      },
      {
        "sha": "575d7de",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/orm/commit/575d7de1db4f6dad80550d0b4f5b08e7f8724b34"
      },
      {
        "sha": "04fa71e",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/orm/commit/04fa71e29eb1111e55465cf1010c897d9594151f"
      },
      {
        "sha": "5b5c0ba",
        "date": "2026-12-22",
        "message": "Nest table, column, and DTO types under Orm.",
        "url": "https://github.com/uranest/orm/commit/5b5c0ba0150d60a50c50ac58934fcc3302425efa"
      },
      {
        "sha": "a64411b",
        "date": "2026-12-21",
        "message": "Cache list SQL and write DTO JSON without a tree.",
        "url": "https://github.com/uranest/orm/commit/a64411b26995ea6d375cb1355a0a1eca01463fe8"
      },
      {
        "sha": "3179eac",
        "date": "2026-12-21",
        "message": "Own table reads, DTOs, and chained ORM calls.",
        "url": "https://github.com/uranest/orm/commit/3179eacf9dabf43a0814e192fa652e6dc533bdc8"
      },
      {
        "sha": "fd2fc7e",
        "date": "2026-12-21",
        "message": "Flatten match cases and point the README at the demo repos.",
        "url": "https://github.com/uranest/orm/commit/fd2fc7ecc0cbf5a0d8cd2147f3ef7e35e2b2e8fc"
      },
      {
        "sha": "c3098e3",
        "date": "2026-12-21",
        "message": "Add table models on top of db.",
        "url": "https://github.com/uranest/orm/commit/c3098e3ae34b4401a1052c8046285f22b970cbfe"
      }
    ]
  },
  {
    "name": "mongo",
    "kind": "library",
    "repo": "https://github.com/uranest/mongo",
    "commits": [
      {
        "sha": "ca96439",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/mongo/commit/ca964398318e1be966c15dd46e96a814e1fb994d"
      },
      {
        "sha": "3bd4205",
        "date": "2026-12-24",
        "message": "Start Mongo with Mongo::open instead of Mongo::Db::open.",
        "url": "https://github.com/uranest/mongo/commit/3bd42054334798f0d8b42ff7239e9e60ea5389ab"
      },
      {
        "sha": "15a58da",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/mongo/commit/15a58da2431f18c1194c8bb8e5120cb5a3233628"
      },
      {
        "sha": "6d3f303",
        "date": "2026-12-23",
        "message": "Use test::status and test::bail in the tests.",
        "url": "https://github.com/uranest/mongo/commit/6d3f303e5a51db8fd19ac012bfa7fa81e112522b"
      },
      {
        "sha": "dd6e618",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files.",
        "url": "https://github.com/uranest/mongo/commit/dd6e618cef8b665294752c55f6313e2f84b657a8"
      },
      {
        "sha": "48dfc3c",
        "date": "2026-12-22",
        "message": "Nest Db under the Mongo module.",
        "url": "https://github.com/uranest/mongo/commit/48dfc3c6e76f92793aa2fb9243522b16feafc953"
      },
      {
        "sha": "ab8c1b1",
        "date": "2026-12-21",
        "message": "Return JSON documents from find, insert, count, and index.",
        "url": "https://github.com/uranest/mongo/commit/ab8c1b17dd8f9c05ecea67af3d3bf93f9b0f8cd9"
      },
      {
        "sha": "fdddfb3",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/mongo/commit/fdddfb3e278db94d8e329ef8044d1c8da823dd27"
      },
      {
        "sha": "6b04c22",
        "date": "2026-12-21",
        "message": "Add libmongoc bindings and a JSON document API for Ura.",
        "url": "https://github.com/uranest/mongo/commit/6b04c227e5ac2d1c763039f66f8780b8a71b9ab5"
      }
    ]
  },
  {
    "name": "docker",
    "kind": "library",
    "repo": "https://github.com/uranest/docker",
    "commits": [
      {
        "sha": "e866246",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/docker/commit/e866246b7e18d88612dec3af082a65ad5d29a474"
      },
      {
        "sha": "d63d8ac",
        "date": "2026-12-22",
        "message": "Merge origin/main and keep the namespaced Docker README.",
        "url": "https://github.com/uranest/docker/commit/d63d8ac62a70a455a889be3319f13f105cac87ec"
      },
      {
        "sha": "a33ec63",
        "date": "2026-12-22",
        "message": "Nest Image and Container under Docker and split image pull.",
        "url": "https://github.com/uranest/docker/commit/a33ec63ac0ca099d59be8ae7fe75d0969e53a7e4"
      },
      {
        "sha": "d988c7d",
        "date": "2026-12-21",
        "message": "Give the README a header.",
        "url": "https://github.com/uranest/docker/commit/d988c7d6f75f66dcba96ae215b0782b30dae069b"
      },
      {
        "sha": "123658a",
        "date": "2026-12-21",
        "message": "Use core sockets and point the README at the demo repos.",
        "url": "https://github.com/uranest/docker/commit/123658a0a0bd8326fd2f48d5f9264da4c39e2456"
      },
      {
        "sha": "4bb6af5",
        "date": "2026-12-20",
        "message": "Bind docker HTTP replies from the match.",
        "url": "https://github.com/uranest/docker/commit/4bb6af543fa2d5ffa5b743f3cba982c834e596b4"
      },
      {
        "sha": "c161980",
        "date": "2026-12-20",
        "message": "Add the current folder layout for this package.",
        "url": "https://github.com/uranest/docker/commit/c1619801550d216a2027c2584211b27cfdc56659"
      }
    ]
  },
  {
    "name": "graphics",
    "kind": "library",
    "repo": "https://github.com/uranest/graphics",
    "commits": [
      {
        "sha": "62b466c",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/graphics/commit/62b466cd33463b096fc41d84d48dce48e4c3a730"
      },
      {
        "sha": "a611d14",
        "date": "2026-12-24",
        "message": "Open windows with Window::open and build colors with Color::new.",
        "url": "https://github.com/uranest/graphics/commit/a611d14d2822987fa1ce1eb5e83eb34a5754f82a"
      },
      {
        "sha": "48f8d43",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/graphics/commit/48f8d431f22499724d524d69d78f791cb0ee049d"
      },
      {
        "sha": "87eb844",
        "date": "2026-12-23",
        "message": "Point the project links at the ura-* repos.",
        "url": "https://github.com/uranest/graphics/commit/87eb844533b0bd3827f2cbeb367f46571184eb0f"
      },
      {
        "sha": "ba9bfc2",
        "date": "2026-12-23",
        "message": "Map every letter, digit, Tab, Enter, Backspace, Ctrl, Shift and Alt to Key on SDL2 and raylib.",
        "url": "https://github.com/uranest/graphics/commit/ba9bfc2131180ac6b7fd934b45c2f07d13babe02"
      },
      {
        "sha": "d8b6022",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/graphics/commit/d8b602244293d64c3791e47b15fce3781c60e16d"
      },
      {
        "sha": "e54500c",
        "date": "2026-12-21",
        "message": "Install SDL2 and OpenGL from make on any OS and arch.",
        "url": "https://github.com/uranest/graphics/commit/e54500c2f68f91dafbe10c485e38342c80bafeb0"
      },
      {
        "sha": "53c3285",
        "date": "2026-12-21",
        "message": "Point the pacman demo at ura-pacman.",
        "url": "https://github.com/uranest/graphics/commit/53c32859dff331390ccb2aba3feb78be2a3c1c7e"
      },
      {
        "sha": "33e4c4d",
        "date": "2026-12-21",
        "message": "List the games that use graphics.",
        "url": "https://github.com/uranest/graphics/commit/33e4c4d1c18b96124365ba09007b7496b46a52b2"
      },
      {
        "sha": "841aa45",
        "date": "2026-12-21",
        "message": "Point the README at uranest/ura and the demo repos.",
        "url": "https://github.com/uranest/graphics/commit/841aa45b0765e39b55a6a3158dab1b8370546b9b"
      },
      {
        "sha": "05b547c",
        "date": "2026-12-20",
        "message": "Drop an empty ok case from the README example.",
        "url": "https://github.com/uranest/graphics/commit/05b547c81ed977172c02840505825593f62ecc21"
      },
      {
        "sha": "f88ca75",
        "date": "2026-12-20",
        "message": "Move graphics onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/graphics/commit/f88ca75925b6225202e49aabc86cba189373d978"
      }
    ]
  },
  {
    "name": "vulkan",
    "kind": "library",
    "repo": "https://github.com/uranest/vulkan",
    "commits": [
      {
        "sha": "60f3cd6",
        "date": "2026-12-24",
        "message": "Bind Vulkan::open in the README sample.",
        "url": "https://github.com/uranest/vulkan/commit/60f3cd67647fa4f62224e65d65a96ff2d81a9c42"
      },
      {
        "sha": "a4785c1",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/vulkan/commit/a4785c1e1ecba2324788a3688d1bbe06ddf7e9eb"
      },
      {
        "sha": "90b994e",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/vulkan/commit/90b994eb9a8a27879f59a1cfa7d4a6a0abff674f"
      },
      {
        "sha": "dc746a3",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/vulkan/commit/dc746a36449b2923029820704bf30651599ffa76"
      },
      {
        "sha": "c08fb0b",
        "date": "2026-12-21",
        "message": "Give the README a header.",
        "url": "https://github.com/uranest/vulkan/commit/c08fb0be8a3b93e1bb277a7ca6183d4a3f1ac771"
      },
      {
        "sha": "72a2f15",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/vulkan/commit/72a2f152a1878fef694ffb1f236a2abc12e416b4"
      },
      {
        "sha": "2f7587d",
        "date": "2026-12-20",
        "message": "Bind the Vulkan session and adapter from the match.",
        "url": "https://github.com/uranest/vulkan/commit/2f7587dfded60714619a4869a1fb66636cd7c402"
      },
      {
        "sha": "36316d9",
        "date": "2026-12-20",
        "message": "Move this package onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/vulkan/commit/36316d91920d219d3bcd74fafbbcb8746a3095c9"
      },
      {
        "sha": "6fad6b9",
        "date": "2026-12-19",
        "message": "add readme",
        "url": "https://github.com/uranest/vulkan/commit/6fad6b95bc6fb6481ce64ce69aede62420860e5a"
      },
      {
        "sha": "0b85dfe",
        "date": "2026-12-19",
        "message": "read vulkan name with string",
        "url": "https://github.com/uranest/vulkan/commit/0b85dfee55110b21f4e1d818960aa1c3938777d5"
      },
      {
        "sha": "0fad161",
        "date": "2026-12-19",
        "message": "split vulkan struct",
        "url": "https://github.com/uranest/vulkan/commit/0fad161dc97a42b2a0f2ca113beb2bc91e3cca7f"
      },
      {
        "sha": "ecdb802",
        "date": "2026-12-19",
        "message": "add vulkan device open",
        "url": "https://github.com/uranest/vulkan/commit/ecdb802c865755d0abe69e800bbb2644029bdb44"
      }
    ]
  },
  {
    "name": "opencl",
    "kind": "library",
    "repo": "https://github.com/uranest/opencl",
    "commits": [
      {
        "sha": "680d6f7",
        "date": "2026-12-24",
        "message": "Bind OpenCL::open in the README sample.",
        "url": "https://github.com/uranest/opencl/commit/680d6f7a545671db92c01109209e10b0b480c0f3"
      },
      {
        "sha": "fb79da5",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/opencl/commit/fb79da5be0183b161b4bc6555cf864cd78c9dc45"
      },
      {
        "sha": "0a2712e",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/opencl/commit/0a2712ee7c0492fdc8c24e706722b49bde2108b7"
      },
      {
        "sha": "6f1dea0",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/opencl/commit/6f1dea0edf0da681ba3c49aa8b87467a6cfe1e8d"
      },
      {
        "sha": "3cb4fc6",
        "date": "2026-12-21",
        "message": "Give the README a header.",
        "url": "https://github.com/uranest/opencl/commit/3cb4fc6bc9655f928ddae2c3c074d4c0e5ecd0b8"
      },
      {
        "sha": "9cfb372",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/opencl/commit/9cfb3721ae45e2487cae2d7fe0ea35fe9ed32ae9"
      },
      {
        "sha": "c4e27f8",
        "date": "2026-12-20",
        "message": "Move opencl onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/opencl/commit/c4e27f85baf7a597624738ab7e67e46a5c18e78d"
      },
      {
        "sha": "1b10074",
        "date": "2026-12-19",
        "message": "add readme",
        "url": "https://github.com/uranest/opencl/commit/1b100746a6d792a22e3aa8d307a78e118b07bdbf"
      },
      {
        "sha": "f7b61e0",
        "date": "2026-12-19",
        "message": "use array and string in opencl",
        "url": "https://github.com/uranest/opencl/commit/f7b61e04bfb5106a112599f7e69d5a7bd0763f7e"
      },
      {
        "sha": "0f43f8a",
        "date": "2026-12-19",
        "message": "add opencl device open",
        "url": "https://github.com/uranest/opencl/commit/0f43f8ac0dac496e7e6b8ba7e647b86e50806d43"
      },
      {
        "sha": "ed55c8a",
        "date": "2026-12-19",
        "message": "add opencl bindings",
        "url": "https://github.com/uranest/opencl/commit/ed55c8ab14db6c987186c07a117b730c626b8a09"
      }
    ]
  },
  {
    "name": "cuda",
    "kind": "library",
    "repo": "https://github.com/uranest/cuda",
    "commits": [
      {
        "sha": "4793dff",
        "date": "2026-12-24",
        "message": "Bind Cuda::open in the README sample.",
        "url": "https://github.com/uranest/cuda/commit/4793dff85307ae2dde8ac7d7554ed435cc3463b6"
      },
      {
        "sha": "b4ca1b2",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/cuda/commit/b4ca1b26fccaa64acbecb7256c26c26ddedafff4"
      },
      {
        "sha": "629a435",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/cuda/commit/629a43566b5915bf269c36bd2f5e659f49cf4399"
      },
      {
        "sha": "854a64c",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/cuda/commit/854a64c737124cd85e0064c32ca85dc47a05df05"
      },
      {
        "sha": "b117792",
        "date": "2026-12-21",
        "message": "Give the README a header.",
        "url": "https://github.com/uranest/cuda/commit/b11779204e75bd3b95ee1be451a0acb0f52bc58d"
      },
      {
        "sha": "f922351",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/cuda/commit/f922351902385bbfc252c0d53ee6fe2cf13143e0"
      },
      {
        "sha": "67506a2",
        "date": "2026-12-20",
        "message": "Move this package onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/cuda/commit/67506a2cbb59ae6e1f2ae920ac81c21c47e91888"
      },
      {
        "sha": "f10bba0",
        "date": "2026-12-19",
        "message": "add readme",
        "url": "https://github.com/uranest/cuda/commit/f10bba052e3b241aa67b906ae50115164c5035b0"
      },
      {
        "sha": "6890126",
        "date": "2026-12-19",
        "message": "use string in cuda",
        "url": "https://github.com/uranest/cuda/commit/68901260656a6e640618f4f4120f1339f7743c22"
      },
      {
        "sha": "0ec3560",
        "date": "2026-12-19",
        "message": "add cuda device open",
        "url": "https://github.com/uranest/cuda/commit/0ec35605427d2d7a1022ffdaa0451dac499e7d66"
      },
      {
        "sha": "0093e0a",
        "date": "2026-12-19",
        "message": "add cuda bindings",
        "url": "https://github.com/uranest/cuda/commit/0093e0a892b5834547cd51b30b6609f05c6ea9e3"
      }
    ]
  },
  {
    "name": "gpu",
    "kind": "library",
    "repo": "https://github.com/uranest/gpu",
    "commits": [
      {
        "sha": "ad1779c",
        "date": "2026-12-24",
        "message": "Document Gpu::open as the facade exception.",
        "url": "https://github.com/uranest/gpu/commit/ad1779c561ce4fb3c67a316bb339a2f494f3c39f"
      },
      {
        "sha": "60b1bf8",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/gpu/commit/60b1bf859fdf1cad4e165babdd5061d92a99a5df"
      },
      {
        "sha": "189c537",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/gpu/commit/189c5374656aa5b98b6e2a61ef889902364df3ba"
      },
      {
        "sha": "20a2b7a",
        "date": "2026-12-21",
        "message": "Install missing GPU C libraries from make.",
        "url": "https://github.com/uranest/gpu/commit/20a2b7ada158d26edd173a993b8613d645abd16e"
      },
      {
        "sha": "aa8df3c",
        "date": "2026-12-21",
        "message": "Give the README a header.",
        "url": "https://github.com/uranest/gpu/commit/aa8df3cf61668e637cebccac6f48e1df57882e76"
      },
      {
        "sha": "bedfc7c",
        "date": "2026-12-21",
        "message": "Point the README at the demo repos.",
        "url": "https://github.com/uranest/gpu/commit/bedfc7c97aeb3a5695e7163d39c00f1bfee1c5af"
      },
      {
        "sha": "f73b7a4",
        "date": "2026-12-20",
        "message": "Move this package onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/gpu/commit/f73b7a4030f4eba2bf36334cacb8deddb1dd0be7"
      },
      {
        "sha": "8cea230",
        "date": "2026-12-19",
        "message": "add readme",
        "url": "https://github.com/uranest/gpu/commit/8cea230df6ace1ab0b6683e4058d896603c0b1f7"
      },
      {
        "sha": "5b01ba5",
        "date": "2026-12-19",
        "message": "add gpu open",
        "url": "https://github.com/uranest/gpu/commit/5b01ba5e92570aa2a1c11558c2407e03d63e39d4"
      }
    ]
  },
  {
    "name": "ai",
    "kind": "library",
    "repo": "https://github.com/uranest/ai",
    "commits": [
      {
        "sha": "1b2ad7f",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/ai/commit/1b2ad7ffd9aead0ce05da08f9ce38b5ab933ec11"
      },
      {
        "sha": "ad114a1",
        "date": "2026-12-24",
        "message": "Build Ai::Turn with Turn::new.",
        "url": "https://github.com/uranest/ai/commit/ad114a1bc32f75c7dd5547a50b40ab757a4b0f5f"
      },
      {
        "sha": "c3ca6ba",
        "date": "2026-12-24",
        "message": "Start Ai with new, then open the chosen backend.",
        "url": "https://github.com/uranest/ai/commit/c3ca6ba34b0950a0bef830bf87d4c953889cd78d"
      },
      {
        "sha": "096dbeb",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/ai/commit/096dbeb8eac93e863d54da9257092c6859faa31e"
      },
      {
        "sha": "f2f5743",
        "date": "2026-12-23",
        "message": "Use test::status, test::bail and test::skip in the tests.",
        "url": "https://github.com/uranest/ai/commit/f2f5743ad91a4adf1aaedb1f4475c8188c3a3123"
      },
      {
        "sha": "7ae7944",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files.",
        "url": "https://github.com/uranest/ai/commit/7ae794431884588594c17684d1f31cc95f6c3d22"
      },
      {
        "sha": "017e99e",
        "date": "2026-12-22",
        "message": "Nest Turn under the Ai module.",
        "url": "https://github.com/uranest/ai/commit/017e99effcb78ae21890dc8ad202890c0c9bcb87"
      },
      {
        "sha": "f9348d3",
        "date": "2026-12-21",
        "message": "Install llama C libraries from make.",
        "url": "https://github.com/uranest/ai/commit/f9348d3477604b90abfc843ea24b6b6c129b75fd"
      },
      {
        "sha": "108644a",
        "date": "2026-12-21",
        "message": "Add a chat interface over Ollama and llama.cpp.",
        "url": "https://github.com/uranest/ai/commit/108644a5c79561bf63a3448ec147118dfbe9ab16"
      }
    ]
  },
  {
    "name": "llama",
    "kind": "library",
    "repo": "https://github.com/uranest/llama",
    "commits": [
      {
        "sha": "6da0c3b",
        "date": "2026-12-24",
        "message": "Refresh the lock after the package start change.",
        "url": "https://github.com/uranest/llama/commit/6da0c3bec9e64f2a1d0b996329ed505140618a06"
      },
      {
        "sha": "fa7816a",
        "date": "2026-12-24",
        "message": "Bind Llama::open in the README sample.",
        "url": "https://github.com/uranest/llama/commit/fa7816aa98c879ad19addffde4c87b8b3522e1c8"
      },
      {
        "sha": "1db4175",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/llama/commit/1db4175f2690781f4c7a2e92ac40c9c45b84a735"
      },
      {
        "sha": "f4a7cb4",
        "date": "2026-12-23",
        "message": "Use test::status and test::bail in the tests.",
        "url": "https://github.com/uranest/llama/commit/f4a7cb45d737a4432d86b9079bafe4987a4be6e3"
      },
      {
        "sha": "cc93944",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files.",
        "url": "https://github.com/uranest/llama/commit/cc939443a39763d19563a60540551b0ce41a2d11"
      },
      {
        "sha": "087dd64",
        "date": "2026-12-22",
        "message": "Keep the llama open match value on the same line as ok.",
        "url": "https://github.com/uranest/llama/commit/087dd648e64b500aa5733beb6c2bc1e306bf53ef"
      },
      {
        "sha": "a933c0c",
        "date": "2026-12-21",
        "message": "Install missing C libraries from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/llama/commit/a933c0c291789029543d983c3d606185ea55217f"
      },
      {
        "sha": "a56b45d",
        "date": "2026-12-21",
        "message": "Add llama.cpp bindings and a GGUF completion API for Ura.",
        "url": "https://github.com/uranest/llama/commit/a56b45d896fa251f911d0e3a446460e09f611ba1"
      }
    ]
  },
  {
    "name": "llvm",
    "kind": "library",
    "repo": "https://github.com/uranest/llvm",
    "commits": [
      {
        "sha": "afedfb7",
        "date": "2026-12-23",
        "message": "Print the package folder and the make -C command when the C library is missing.",
        "url": "https://github.com/uranest/llvm/commit/afedfb7b4f8db98ac6ed66f122b20371023767b0"
      },
      {
        "sha": "3463951",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the Ura compiler and site.",
        "url": "https://github.com/uranest/llvm/commit/3463951860bfbf4bbfe1fcdeaf552750f12491ba"
      },
      {
        "sha": "41c2ab9",
        "date": "2026-12-22",
        "message": "Rename LLVM builders and add helpers to emit a native object.",
        "url": "https://github.com/uranest/llvm/commit/41c2ab957f031efab35f6a943fecb04895cf9284"
      },
      {
        "sha": "d0ce311",
        "date": "2026-12-21",
        "message": "Install LLVM from make, and report a missing library with io::err.",
        "url": "https://github.com/uranest/llvm/commit/d0ce31137b1c4cfdda230a570fb2be96d0ceaf5a"
      },
      {
        "sha": "b305f98",
        "date": "2026-12-21",
        "message": "List apps that use llvm.",
        "url": "https://github.com/uranest/llvm/commit/b305f981573ad45588a10431a88553f5eae036eb"
      },
      {
        "sha": "45a1559",
        "date": "2026-12-21",
        "message": "Use the current core APIs and point the README at the demo repos.",
        "url": "https://github.com/uranest/llvm/commit/45a1559446e0234e165e4320855ac5e1c83e2903"
      },
      {
        "sha": "8b62c02",
        "date": "2026-12-20",
        "message": "Move this package onto the folder layout with a root _.ura.",
        "url": "https://github.com/uranest/llvm/commit/8b62c02890769fba36bad6aacc22b2d921f509a7"
      },
      {
        "sha": "89eac97",
        "date": "2026-12-20",
        "message": "publish llvm bindings as a uranest package",
        "url": "https://github.com/uranest/llvm/commit/89eac977709df834e00cf4274ffd28ea04d60bce"
      },
      {
        "sha": "cd78085",
        "date": "2026-12-20",
        "message": "llvm bindings",
        "url": "https://github.com/uranest/llvm/commit/cd7808514d757f79469eae753609cbdce0c2a54a"
      }
    ]
  },
  {
    "name": "test",
    "kind": "library",
    "repo": "https://github.com/uranest/test",
    "commits": [
      {
        "sha": "a05a8e4",
        "date": "2026-12-23",
        "message": "Describe the test helpers, and point the Atelier link at ura-booking.",
        "url": "https://github.com/uranest/test/commit/a05a8e4b0552b53ad6fe5935653f5317cd6ab42b"
      },
      {
        "sha": "2c623eb",
        "date": "2026-12-23",
        "message": "Bind each match on its own line in the self-checks instead of nesting them.",
        "url": "https://github.com/uranest/test/commit/2c623ebb8ef970c8fba863142065db2b2c203ef1"
      },
      {
        "sha": "a2900dd",
        "date": "2026-12-22",
        "message": "Add server, socket, status and skip checks, show what differs, and test the package itself.",
        "url": "https://github.com/uranest/test/commit/a2900dd265d436736536b1febaf49f8e4a4bd039"
      },
      {
        "sha": "6299aaa",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files.",
        "url": "https://github.com/uranest/test/commit/6299aaa9902d4dbd08c4b3fd34a271dabfde264e"
      },
      {
        "sha": "54b323d",
        "date": "2026-12-21",
        "message": "List Atelier as a test user.",
        "url": "https://github.com/uranest/test/commit/54b323dee2f809007348ff9f624167b0bc216265"
      },
      {
        "sha": "39c18c0",
        "date": "2026-12-21",
        "message": "Add Ura test checks.",
        "url": "https://github.com/uranest/test/commit/39c18c0a95a5ff559ac22b1ce99a3943d2ab8c3f"
      }
    ]
  },
  {
    "name": "agent",
    "kind": "guides",
    "repo": "https://github.com/uranest/agent",
    "commits": [
      {
        "sha": "e4335aa",
        "date": "2026-12-24",
        "message": "Write the shared library use rule into the agent guides.",
        "url": "https://github.com/uranest/agent/commit/e4335aac11adbdf90d8ab56b7936b52596e3a4c8"
      },
      {
        "sha": "7ab4e5b",
        "date": "2026-12-24",
        "message": "Say that a project can shorten HTTP handlers with Req and Res.",
        "url": "https://github.com/uranest/agent/commit/7ab4e5bee91891a966fe4a085e4c1fb26e13427f"
      },
      {
        "sha": "96cdb11",
        "date": "2026-12-23",
        "message": "Require a struct attribute, put method-only groups in a mod, and say that make installs a missing C library.",
        "url": "https://github.com/uranest/agent/commit/96cdb1197be6a275e4d34bc7e6c75464787f5623"
      },
      {
        "sha": "eda2aae",
        "date": "2026-12-23",
        "message": "Ignore local PLAN files.",
        "url": "https://github.com/uranest/agent/commit/eda2aae23ea5f169499b33482c87633d5a409b9f"
      },
      {
        "sha": "42d31bf",
        "date": "2026-12-23",
        "message": "Point the guides at uranest tools and mohammedhrima/ura-* projects, and drop ansible.",
        "url": "https://github.com/uranest/agent/commit/42d31bff26e33c5bd8b89d5501adbdc38ff1d6d0"
      },
      {
        "sha": "fe619bb",
        "date": "2026-12-22",
        "message": "Document ura upgrade in the CLI guide.",
        "url": "https://github.com/uranest/agent/commit/fe619bbd33b0a6fa0b034e9d0670309c603d7475"
      },
      {
        "sha": "52f3eb8",
        "date": "2026-12-22",
        "message": "Ignore local Cursor files and link the compiler repo and site.",
        "url": "https://github.com/uranest/agent/commit/52f3eb85e04b9aee86d3096084e28613cba26091"
      },
      {
        "sha": "445f663",
        "date": "2026-12-22",
        "message": "Point CLI install notes at the website installer URLs.",
        "url": "https://github.com/uranest/agent/commit/445f663ee0886c14d0e65e84928b1529f7f6f7d8"
      },
      {
        "sha": "3b4ccac",
        "date": "2026-12-22",
        "message": "Expand the language guide and document installer commands.",
        "url": "https://github.com/uranest/agent/commit/3b4ccac7d1baf2d1a53164dcb6a5a1d7708a97bc"
      },
      {
        "sha": "eae3e90",
        "date": "2026-12-22",
        "message": "Align the none port fallback in maybePort.",
        "url": "https://github.com/uranest/agent/commit/eae3e90ff109d3f0863fcb5ae11ce70cec4be688"
      },
      {
        "sha": "fd4043e",
        "date": "2026-12-21",
        "message": "Point the pacman demo at ura-pacman.",
        "url": "https://github.com/uranest/agent/commit/fd4043ee423b5ac7ff991d9935ef4e5295e4364e"
      },
      {
        "sha": "c0c1c9a",
        "date": "2026-12-21",
        "message": "List the personal demo repos in the agent README.",
        "url": "https://github.com/uranest/agent/commit/c0c1c9a771e8edcc4a94eb28dca51e68bf24c387"
      }
    ]
  }
];

export const HISTORY_AT = "2026-12-24";
