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
    },
    dynamicView: {
      type: Object,
      default: () => null,
    },
    openedBy: {
      type: String,
      default: () => null,
    },
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.created" });
    this.$locals = Object.assign({
      mode: "explorer", // also: "file selector", "files selector", "directory selector",
      location: false, // 
      selected: [],
      dynamicView: this.dynamicView,
      dialog: this.dynamicView?.$attrs.dialog,
      delayedSaveTimeout: -1,
      delayedSaveMilliseconds: 1200,
      copied: {
        files: [],
        isCut: false,
      },
      buttons: {
        top: {
          head: [
            /* @commented $.compiler.inject.source("./DefaultButtons/TogglePanelLeft.js"), */
            
          ],
          tail: [
            /* @commented $.compiler.inject.source("./DefaultButtons/SaveFile.js"), */
            /* @commented $.compiler.inject.source("./DefaultButtons/ToggleSidebars.js"), */
            /* @commented $.compiler.inject.source("./DefaultButtons/TogglePanelRight.js"), */
          ],
        },
        left: {
          head: [
            $compiler.inject.source("./DefaultButtons/DarkMode.js"),
            $compiler.inject.source("./DefaultButtons/EvaluateJs.js"),
            $compiler.inject.source("./CustomButtons/ValidateFastTaskScript.js"),
            $compiler.inject.source("./DefaultButtons/FontSize.js"),
            $compiler.inject.source("./DefaultButtons/FontFamily.js"),
            $compiler.inject.source("./DefaultButtons/TextWrap.js"),
          ],
          tail: [],
        },
        right: {
          head: [
            // @DESCARTADO toolbox, pero queda de ejemplo para siguientes: (parte 2)
            // $.compiler.inject.source("./DefaultButtons/CommonTools.js"),
            // Solo directorio:
            $compiler.inject.source("./DefaultButtons/GoUp.js"),
            
            $compiler.inject.source("./DefaultButtons/NewFile.js"),
            $compiler.inject.source("./DefaultButtons/NewFolder.js"),
            $compiler.inject.source("./DefaultButtons/Paste.js"),

            $compiler.inject.source("./DefaultButtons/Copy.js"),
            $compiler.inject.source("./DefaultButtons/Cut.js"),
            $compiler.inject.source("./DefaultButtons/Delete.js"),
            $compiler.inject.source("./DefaultButtons/Rename.js"),
            // Solo fichero:
            // @commented: $.compiler.inject.source("./DefaultButtons/SaveFileAndReturn.js"),
            // @commented: $.compiler.inject.source("./DefaultButtons/SaveFile.js"),
            $compiler.inject.source("./DefaultButtons/RenderizeMd.js"),
            $compiler.inject.source("./DefaultButtons/VisualizeMd.js"),
            $compiler.inject.source("./DefaultButtons/VisualizeHtml.js"),
            $compiler.inject.source("./DefaultButtons/VisualizeJs.js"),
            $compiler.inject.source("./DefaultButtons/VisualizeCss.js"),
            $compiler.inject.source("./DefaultButtons/Talk.js"),
          ],
          tail: [],
        },
        bottom: {
          head: [
            
          ],
          tail: [],
        },
      },
    }, this.options);
    if(this.driver) {
      this.$locals.fs = this.driver;
    } else {
      Std.classes.IdbFilesystem.onGloballyMounted.then(idbfs => {
        this.$locals.fs = idbfs;
        this.setLocation(this.openedBy);
        return idbfs;
      });
    }
  },
  mounted() {
    Export_as_last_view: {
      Std.classes.IdbFilesystem.lastView = this;
    }
  },
  methods: {
    refreshView(resetLocation = false) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.refreshView" });
      this.$forceUpdate(true);
      this.$refs.locationBar?.refreshView();
      this.refreshSidePanels();
    },
    refreshSidePanels() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.refreshSidePanels" });
      this.$refs.top?.refreshView();
      this.$refs.bottom?.refreshView();
      this.$refs.left?.refreshView();
      this.$refs.right?.refreshView();
    },
    resetLocation() {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.resetLocation" });
      return this.setLocation(this.$locals.location);
    },
    addIndentationInEditor(event) {
      event.preventDefault();
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.addIndentationInEditor" });
      const tabChar = "  ";
      const l = tabChar.length;
      const t = this.$refs.editor_textarea;
      const v = t.value;
      const s = t.selectionStart;
      const e = t.selectionEnd;
      const p = s + l;
      t.value = v.substr(0,s) + tabChar + v.substr(e);
      t.selectionStart = p;
      t.selectionEnd = p;
    },
    async saveFile(failSilently = false) {
      const editor = this.$refs.editor_textarea;
      const file = this.$locals.location;
      if(!editor) {
        if(!failSilently) {
          const error = new Error("No se encontró el editor");
          Std.objects.GlobalToastPort.log(`❌ 💾 ${file}\n\n${error.name}: ${error.message}`);
        }
        return -1;
      }
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.saveFile" });
      clearTimeout(this.$locals.delayedSaveTimeout);
      await this.$locals.fs.writeFile(this.$locals.location, editor.value);
      Std.objects.GlobalToastPort.log(`💾 ${file}`);
      return true;
    },
    saveDelayedly() {
      clearTimeout(this.$locals.delayedSaveTimeout);
      const editorClassList = this.$refs.editor_textarea?.classList;
      editorClassList.add("saving");
      this.$locals.delayedSaveTimeout = setTimeout(async () => {
        $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.saveDelayedly" });
        await this.saveFile(true);
        editorClassList.remove("saving");
      }, this.$locals.delayedSaveMilliseconds);
    },
    evaluateJsIfAny() {
      if(!this.$locals.locationInfo.isFile) return -1;
      Std.functions.createAsyncFunction(this.$refs.editor_textarea.value, {});
    },
    onTabPressInTextEditor(event) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.onTabPressInTextEditor" });
      if(event.target.tagName === 'TEXTAREA' && event.target === this.$refs.editor_textarea) {
        if (event.key === "Tab") {
          event.preventDefault();
          event.target.setRangeText("\t", event.target.selectionStart, event.target.selectionEnd, "end");
        }
      }
    },
    getFilenameFromPath(filepath) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.getFilenameFromPath" });
      return filepath.split("/").pop();
    },
    toggleSelected(fileObject, index = -1, event) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.toggleSelected" });
      if(event) event.stopPropagation();
      const pos = this.$locals.selected.indexOf(fileObject);
      if(pos === -1) {
        this.$locals.selected.push(fileObject);
      } else {
        this.$locals.selected.splice(pos, 1);
      }
      if(index === -1) {
        this.refreshView();
      } else {
        this.synchronizeFilesTableButton(index);
        this.refreshSidePanels();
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
      if(this.$locals.locationInfo.isFile) {
        clearTimeout(this.$locals.delayedSaveTimeout);
        this.saveFile();
      }
      const currentLocation = this.$locals.location;
      const upperDir = currentLocation ? $moduler._joinPaths([currentLocation, ".."]) : null;
      return this.setLocation(upperDir);
    },
    findFirstButtonWhere(filter, sides = undefined, parts = undefined) {
      if(!sides) sides = ["top","bottom","left","right"];
      for(let indexSide=0; indexSide<sides.length; indexSide++) {
        const side = sides[indexSide];
        const match = this.$refs[side].findFirstButtonWhere(filter, parts);
        if(match) return match;
      }
      return null;
    },
    toggleCommonTools(toState = undefined, elementShortcut = undefined) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.toggleCommonTools" });
      if(!(elementShortcut instanceof HTMLElement)) {
        $moduler.assert(typeof elementShortcut === "undefined", "Parameter «elementShortcut» must be instance of HTMLElement or undefined on «FilesystemView.methods.toggleCommonTools»");
        elementShortcut = this.$el.querySelector("toolbox_button");
      }
      if(typeof toState !== "boolean") {
        $moduler.assert(typeof toState === "undefined", "Parameter «toState» must be boolean or undefined on «FilesystemView.methods.toggleCommonTools»");
        toState = !elementShortcut.classList.contains("selected");
      }
      Change_button: {
        elementShortcut.classList[toState ? "add" : "remove"]("selected");
      }
      Refresh_views: {
        this.$refs.right.refreshView();
      }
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
      Se_pierden_los_selected_siempre: {
        this.$locals.selected = [];
      }
      return await this.refreshView();
    },
    synchronizeFilesTableButton(index) {
      this.$refs.files_table.children[index].classList.toggle("selected");
    },
    synchronizeLocationBarText() {
      this.$refs.locationBar?.refreshView();
    },
    clearSelectedRows() {
      this.$locals.selected = [];
      [...this.$el.querySelectorAll(".file_row.selected")].forEach(el => el.classList.remove("selected"));
    },

  },
  static: {
    
  }
})