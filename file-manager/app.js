const FileManager = require("./fileManager");

require("readline");


const manager = new FileManager("./managed-files");

manager.createFile("test.txt", "Hello world");
manager.createFile("notice.md", "# my notice \n\nThis is a markdown file");
manager.listFiles();
manager.readFile("test.txt");
manager.watchDirectory();