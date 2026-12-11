Std.classes.ViewsRegistry.set("FilesystemView", {
  name: "FilesystemView",
  template: $compiler.inject.string("@/src/Std/apis/files/views/FilesystemView/FilesystemView.view.html"),
  props: {
    options: {
      type: Object,
      default: () => ({}),
    },
    driver: {
      type: Object,
      default: () => null,
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.created" });
    this.$locals = Object.assign({
      mode: "explorer", // also: "file selector", "files selector", "directory selector",
      location: false, // 
      selected: [],
      buttons: {
        top: {
          head: [
            /* @commented $compiler.inject.source("./DefaultButtons/TogglePanelLeft.js") */
            $compiler.inject.source("./DefaultButtons/GoUp.js"),
          ],
          tail: [
            $compiler.inject.source("./DefaultButtons/SaveFile.js"),
            $compiler.inject.source("./DefaultButtons/ToggleSidebars.js"),
            /* @commented $compiler.inject.source("./DefaultButtons/TogglePanelRight.js") */
          ],
        },
        left: {
          head: [
            
          ],
          tail: [],
        },
        right: {
          head: [
            $compiler.inject.source("./DefaultButtons/NewFile.js"),
            $compiler.inject.source("./DefaultButtons/NewFolder.js"),
          ],
          tail: [],
        },
        bottom: {
          head: [],
          tail: [],
        },
      },
    }, this.options);
    if(this.driver) {
      this.$locals.fs = this.driver;
    } else {
      Std.classes.IdbFilesystem.onGloballyMounted.then(idbfs => {
        this.$locals.fs = idbfs;
        this.setLocation(null);
        return idbfs;
      });
    }
  },
  methods: {
    refreshView(resetLocation = false) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.refreshView" });
      this.$forceUpdate(true);
      this.$refs.locationBar?.refreshView();
      this.$refs.top?.refreshView();
      this.$refs.bottom?.refreshView();
      this.$refs.left?.refreshView();
      this.$refs.right?.refreshView();
    },
    resetLocation() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.resetLocation" });
      return this.setLocation(this.$locals.location);
    },
    getFilenameFromPath(filepath) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.getFilenameFromPath" });
      return filepath.split("/").pop();
    },
    toggleSelected(fullpath, index = -1, event) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.toggleSelected" });
      if(event) event.stopPropagation();
      const pos = this.$locals.selected.indexOf(fullpath);
      if(pos === -1) {
        this.$locals.selected.push(fullpath);
      } else {
        this.$locals.selected.splice(pos, 1);
      }
      if(index === -1) {
        this.refreshView();
      } else {
        this.synchronizeFilesTableButton(index);
      }
    },
    toggleSidePanel(side) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.toggleSidePanel" });
      return this.$refs[side].toggleSelf();
    },
    toggleSidePanels(shouldShow = undefined) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.toggleSidePanel" });
      const leftPanel = this.$refs.left;
      const rightPanel = this.$refs.right;
      if(true === shouldShow) {
        leftPanel.showSelf();
        rightPanel.showSelf();
        return true;
      } else if(false === shouldShow) {
        leftPanel.hideSelf();
        rightPanel.hideSelf();
        return false;
      } else if(typeof shouldShow === "undefined") {
        const wasShown = !rightPanel.$el.classList.contains("not_shown");
        if(wasShown) {
          leftPanel.hideSelf();
          rightPanel.hideSelf();
        } else {
          leftPanel.showSelf();
          rightPanel.showSelf();
        }
        return wasShown;
      } else throw new Error("Parameter «shouldShow» has formal requirements");
    },
    async deleteNode(filepath, filetype, event) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.deleteNode" });
      if(event) event.stopPropagation();
      await (filetype === "file" ? this.$locals.fs.try.deleteFile(filepath) : this.$locals.fs.try.deleteDirectory(filepath));
      return await this.resetLocation();
    },
    goUp() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.goUp" });
      const upperDir = this.$locals.location ? $moduler._joinPaths([this.$locals.location, ".."]) : null;
      return this.setLocation(upperDir);
    },
    appendLocation(fragment) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.appendLocation" });
      const currentLocation = this.$locals.location || "";
      const target = currentLocation ? currentLocation + "/" + fragment : fragment;
      return this.setLocation(target);
    },
    async setLocation(newLocationBrute) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.setLocation" });
      let isFile, isDirectory, children, content;
      const newLocation = newLocationBrute || null;
      const previousLocation = this.$locals.location;
      children = await this.$locals.fs.try.readDirectory(newLocation, true);
      if(Array.isArray(children)) {
        isDirectory = true;
        isFile = false;
        content = false;
        children = children.sort((a,b) => {
          Carpetas_antes:
          if(a.type !== b.type) {
            return a.type !== "file" ? -1 : 1;
          }
          Orden_alfabetico:
          if(a.path > b.path) {
            return 1;
          } else {
            return -1;
          }
        });
      } else {
        content = await this.$locals.fs.try.readFile(newLocation);
        if(typeof content !== "string") {
          throw new Error(`Location was not identified as directory or file: «${newLocation}»`);
        }
        isFile = true;
        isDirectory = false;
        children = false;
      }
      Object.assign(this.$locals, {
        location: newLocation,
        locationInfo: {
          isFile,
          isDirectory,
          children,
          content,
        }
      });
      Se_pierden_los_selected_si_es_diff: {
        if(previousLocation !== newLocation) {
          this.$locals.selected = [];
        }
      }
      return await this.refreshView();
    },
    synchronizeFilesTableButton(index) {
      this.$refs.files_table.children[index].querySelector(".files_table_button.button_to_select").classList.toggle("selected");
    },
    synchronizeLocationBarText() {
      this.$refs.locationBar?.refreshView();
    }
  },
  static: {
    
  }
})