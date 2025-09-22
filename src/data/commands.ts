// src/data/commands.ts
// src/data/commands.ts
import type { Command } from "../types/Command";

export const commands: Record<string, Command> = {
  ls: {
    name: "ls",
    description:
      "Lists the contents of a directory. Example: ls /home/user or ls -l",
  },
  cd: {
    name: "cd",
    description: "Changes the working directory. Example: cd Documents",
  },
  pwd: {
    name: "pwd",
    description: "Prints the current working directory",
  },
  mkdir: {
    name: "mkdir",
    description: "Creates a new directory. Example: mkdir new_folder",
  },
  rmdir: {
    name: "rmdir",
    description: "Removes an empty directory. Example: rmdir old_folder",
  },
  rm: {
    name: "rm",
    description:
      "Removes files or directories. Example: rm file.txt or rm -r folder",
  },
  cp: {
    name: "cp",
    description:
      "Copies files or directories. Example: cp file1.txt file2.txt or cp -r folder1 folder2",
  },
  mv: {
    name: "mv",
    description:
      "Moves or renames files or directories. Example: mv file.txt new_file.txt",
  },
  touch: {
    name: "touch",
    description:
      "Creates an empty file or updates its timestamp. Example: touch new.txt",
  },
  cat: {
    name: "cat",
    description: "Displays the contents of a file. Example: cat file.txt",
  },
  less: {
    name: "less",
    description: "Views a file one screen at a time. Example: less file.txt",
  },
  head: {
    name: "head",
    description:
      "Shows the first lines of a file. Example: head file.txt or head -n 20 file.txt",
  },
  tail: {
    name: "tail",
    description:
      "Shows the last lines of a file. Example: tail file.txt or tail -f log.txt",
  },
  echo: {
    name: "echo",
    description:
      "Prints text to the screen or writes it to a file. Example: echo 'Hello' > file.txt",
  },
  grep: {
    name: "grep",
    description:
      "Searches for text in files. Example: grep 'word' file.txt or grep -r 'word' folder",
  },
  find: {
    name: "find",
    description:
      "Searches for files in directories. Example: find . -name file.txt",
  },
  wc: {
    name: "wc",
    description:
      "Counts lines, words, and characters in files. Example: wc -l file.txt",
  },
  chmod: {
    name: "chmod",
    description:
      "Changes file or directory permissions. Example: chmod 755 file.sh",
  },
  chown: {
    name: "chown",
    description:
      "Changes file or directory owner. Example: chown user:group file.txt",
  },
  ps: {
    name: "ps",
    description: "Shows running processes. Example: ps aux",
  },
  top: {
    name: "top",
    description: "Displays running processes in real time",
  },
  kill: {
    name: "kill",
    description: "Terminates a process by PID. Example: kill 1234",
  },
  df: {
    name: "df",
    description: "Shows disk space usage. Example: df -h",
  },
  du: {
    name: "du",
    description: "Shows directory/file size. Example: du -sh folder",
  },
  tar: {
    name: "tar",
    description:
      "Archives or extracts files. Example: tar -czf archive.tar.gz folder or tar -xzf archive.tar.gz",
  },
  unzip: {
    name: "unzip",
    description: "Extracts zip files. Example: unzip archive.zip",
  },
  curl: {
    name: "curl",
    description:
      "Transfers data from/to a server. Example: curl https://example.com",
  },
  wget: {
    name: "wget",
    description:
      "Downloads files from the web. Example: wget https://example.com/file.zip",
  },
  man: {
    name: "man",
    description: "Shows the manual of a command. Example: man ls",
  },
  whoami: {
    name: "whoami",
    description: "Prints the current logged-in user",
  },
  uname: {
    name: "uname",
    description: "Prints system information. Example: uname -a",
  },
  history: {
    name: "history",
    description: "Shows previously used commands",
  },
  clear: {
    name: "clear",
    description: "Clears the terminal screen",
  },
  exit: {
    name: "exit",
    description: "Exits the terminal session",
  },
};
