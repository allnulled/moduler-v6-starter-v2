(function () {

  /**@:
   * 
   * # Std global object
   * 
   * - Type: object
   * - Global: yes
   * - Properties:
   *    - all:Object
   *    - objects:Object
   *    - functions:Object
   *    - traits:Object
   *    - interfaces:Object
   *    - classes:Object
   *    - parsers:Object
   *    - types:Object
   * - Loads:
   *    - Wave 0: native extensions
   *    - Wave 1: elemental funcions, clases and interfaces
   *    - Wave 2: utility interfaces
   *    - Wave 3: utility classes
   *    - Wave 4: core of types
   *    - Wave 5: filesystem
   *    - Wave 6: ...
   * - ...
   * 
   */
  
  globalThis.Std = {};
  
  Object.assign(Std, {
    all: {},
    objects: {},
    functions: {
      noop: function() {},
    },
    traits: {},
    interfaces: {},
    classes: {},
    parsers: {
      peggy: peggyjs,
      picomatch: picomatch
    },
    types: {},
    externals: {
      peggy: peggyjs,
      picomatch: picomatch,
    },
    // @LATER: Este lo inicializa Std.classes.ViewsRegistry
    views: null,
  });

  Wave_1_Lowest_interfaces_only: {
    Std.all.CreableInterface = Std.interfaces.CreableInterface = $compiler.inject.source("./apis/patterns/CreableInterface/CreableInterface.interface.js");
    Std.all.ClonableInterface = Std.interfaces.ClonableInterface = $compiler.inject.source("./apis/patterns/ClonableInterface/ClonableInterface.interface.js");
    Std.all.ConfigurableInterface = Std.interfaces.ConfigurableInterface = $compiler.inject.source("./apis/patterns/ConfigurableInterface/ConfigurableInterface.interface.js");
    Std.all.InstantiableInterface = Std.interfaces.InstantiableInterface = $compiler.inject.source("./apis/patterns/InstantiableInterface/InstantiableInterface.interface.js");
    Std.all.RoutableInterface = Std.interfaces.RoutableInterface = $compiler.inject.source("./apis/patterns/RoutableInterface/RoutableInterface.interface.js");
  }
  
  Wave_2_Native_extensions_and_dependencies: {
    $compiler.inject.source("./apis/errors/Error.extension/Error.extension.entry.js");
  }
  
  Wave_3_Elemental_functions_classes_and_interfaces: {
    Std.assert = Std.all.assert = Std.functions.assert = $compiler.inject.source("./assert.function.js");
    Std.all.trify = Std.functions.trify = $compiler.inject.source("./apis/errors/trify/trify.function.js");
    Std.all.extractSubstrings = Std.functions.extractSubstrings = $compiler.inject.source("./apis/string/extractSubstrings/extractSubstrings.function.js");
    Std.all.extractMatches = Std.functions.extractMatches = $compiler.inject.source("./apis/string/extractMatches.function.js");
    Std.all.capitalizeString = Std.functions.capitalizeString = $compiler.inject.source("./apis/string/capitalizeString.function.js");
    Std.all.createAsyncFunction = Std.functions.createAsyncFunction = $compiler.inject.source("./apis/function/function.createAsyncFunction.js");
    Std.all.createSyncFunction = Std.functions.createSyncFunction = $compiler.inject.source("./apis/function/function.createSyncFunction.js");
    Std.all.callAsyncSource = Std.functions.callAsyncSource = $compiler.inject.source("./apis/function/function.callAsyncSource.js");
    Std.all.callSyncSource = Std.functions.callSyncSource = $compiler.inject.source("./apis/function/function.callSyncSource.js");
    Std.all.classicStringFormat = Std.functions.classicStringFormat = $compiler.inject.source("./apis/string/function.classicStringFormat.js");
    Std.all.DateFormatter = Std.classes.DateFormatter = $compiler.inject.source("./apis/time/DateFormatter/DateFormatter.class.js");
    Std.all.Timeout = Std.classes.Timeout = $compiler.inject.source("./apis/time/Timeout/Timeout.class.js");
    Std.all.Performancer = Std.classes.Performancer = $compiler.inject.source("./apis/time/Performancer/Performancer.class.js");
    Std.all.Performancer3 = Std.classes.Performancer3 = $compiler.inject.source("./apis/time/Performancer3/Performancer3.class.js");
    Std.all.TryableProxy = Std.classes.TryableProxy = $compiler.inject.source("./apis/errors/TryableProxy/TryableProxy.class.js");
    Std.all.TryableInterface = Std.interfaces.TryableInterface = $compiler.inject.source("./apis/patterns/TryableInterface/TryableInterface.interface.js");
    Std.all.JsonStringifier = Std.classes.JsonStringifier = $compiler.inject.source("./apis/json/JsonStringifier/JsonStringifier.class.js");
    Std.all.NativePrototypes = Std.objects.NativePrototypes = $compiler.inject.source("./apis/reflection/NativePrototypes/NativePrototypes.object.js");
    Std.all.EnvironmenterInterface = Std.interfaces.EnvironmenterInterface = $compiler.inject.source("./apis/environment/Environmenter/EnvironmenterInterface.interface.js");
    Std.all.Environmenter = Std.classes.Environmenter = $compiler.inject.source("./apis/environment/Environmenter/Environmenter.class.js");
    Std.all.Printer = Std.classes.Printer = $compiler.inject.source("./apis/debug/Printer.class.js");
    Std.all.triggerMethodIfExists = Std.functions.triggerMethodIfExists = $compiler.inject.source("./apis/hooks/triggerMethodIfExists.function.js");
    Std.all.Ansi = Std.objects.Ansi = $compiler.inject.source("./apis/console/Ansi/Ansi.object.js");
    Std.all.BooleanUtil = Std.classes.BooleanUtil = $compiler.inject.source("./apis/testing/BooleanUtil/BooleanUtil.class.js");
    Std.all.ObjectUtils = Std.classes.ObjectUtils = $compiler.inject.source("./apis/reflection/ObjectUtils/ObjectUtils.class.js");
    Std.all.ObjectReflector = Std.classes.ObjectReflector = $compiler.inject.source("./apis/reflection/ObjectReflector/ObjectReflector.class.js");
    Std.all.FunctionReflector = Std.classes.FunctionReflector = $compiler.inject.source("./apis/reflection/FunctionReflector/FunctionReflector.class.js");
    Std.all.ClassReflector = Std.classes.ClassReflector = $compiler.inject.source("./apis/reflection/ClassReflector/ClassReflector.class.js");
    Std.all.SourceReflector = Std.classes.SourceReflector = $compiler.inject.source("./apis/reflection/SourceReflector/SourceReflector.class.js");
    Std.all.ComputedProperties = Std.classes.ComputedProperties = $compiler.inject.source("./apis/reflection/ComputedProperties/ComputedProperties.class.js");
    Std.all.Finders = Std.objects.Finders = $compiler.inject.source("./apis/reflection/Finders/Finders.object.js");
    Std.all.UniqueEvent = Std.classes.UniqueEvent = $compiler.inject.source("./apis/events/UniqueEvent/UniqueEvent.class.js");
    Std.all.FunctionsList = Std.classes.FunctionsList = $compiler.inject.source("./apis/events/FunctionsList/FunctionsList.class.js");
    globalThis.StdDate = Std.all.StdDate = Std.classes.StdDate = $compiler.inject.source("./apis/time/StdDate/StdDate.class.js");
  }
  Wave_4_Utility_interfaces: {
    Std.all.EventsBox = Std.classes.EventsBox = $compiler.inject.source("./apis/events/EventsBox/EventsBox.class.js");
    Std.all.IntrospectorInterface = Std.interfaces.IntrospectorInterface = $compiler.inject.source("./apis/reflection/Introspector/IntrospectorInterface.interface.js");
    Std.all.IntrospectableInterfaceFactory = Std.functions.IntrospectableInterfaceFactory = $compiler.inject.source("./apis/reflection/Introspector/IntrospectableInterfaceFactory.interface.js");
    Std.all.RunnableInterface = Std.interfaces.RunnableInterface = $compiler.inject.source("./apis/patterns/RunnableInterface/RunnableInterface.interface.js");
    Std.all.TracerInterface = Std.interfaces.TracerInterface = $compiler.inject.source("./apis/testing/Tracer/TracerInterface.interface.js");
    Std.all.CheckerInterface = Std.interfaces.CheckerInterface = $compiler.inject.source("./apis/testing/Checker/CheckerInterface.interface.js");
    Std.all.AsserterInterface = Std.interfaces.AsserterInterface = $compiler.inject.source("./apis/testing/Asserter/AsserterInterface.interface.js");
    Std.all.TesterInterface = Std.interfaces.TesterInterface = $compiler.inject.source("./apis/testing/Tester/TesterInterface.interface.js");
    Std.all.PropertiesMergerInterface = Std.interfaces.PropertiesMergerInterface = $compiler.inject.source("./apis/merge/PropertiesMerger/PropertiesMergerInterface.interface.js");
    Std.all.UrlerInterface = Std.interfaces.UrlerInterface = $compiler.inject.source("./apis/urls/Urler/UrlerInterface.interface.js");
    Std.all.ProgresserInterface = Std.interfaces.ProgresserInterface = $compiler.inject.source("./apis/debug/Progresser/ProgresserInterface.interface.js");
    Std.all.BasedirInterface = Std.interfaces.BasedirInterface = $compiler.inject.source("./apis/files/Basedir/BasedirInterface.interface.js");
  }
  Wave_5_Utility_classes: {
    Std.all.Basedir = Std.classes.Basedir = $compiler.inject.source("./apis/files/Basedir/Basedir.class.js");
    Std.all.Router = Std.classes.Router = $compiler.inject.source("./apis/patterns/RoutableInterface/Router.class.js");
    Std.all.Introspector = Std.classes.Introspector = $compiler.inject.source("./apis/reflection/Introspector/Introspector.class.js");
    Std.all.DynamicProxy = Std.classes.DynamicProxy = $compiler.inject.source("./apis/reflection/proxy/DynamicProxy/DynamicProxy.class.js");
    Std.all.Urler = Std.classes.Urler = $compiler.inject.source("./apis/urls/Urler/Urler.class.js");
    Std.all.Tracer = Std.classes.Tracer = $compiler.inject.source("./apis/testing/Tracer/Tracer.class.js");
    Std.all.Checker = Std.classes.Checker = $compiler.inject.source("./apis/testing/Checker/Checker.class.js");
    Std.all.Asserter = Std.classes.Asserter = $compiler.inject.source("./apis/testing/Asserter/Asserter.class.js");
    Std.all.PropertiesMerger = Std.classes.PropertiesMerger = $compiler.inject.source("./apis/merge/PropertiesMerger/PropertiesMerger.class.js");
    Std.all.AbstractionMerger = Std.classes.AbstractionMerger = $compiler.inject.source("./apis/merge/AbstractionMerger/AbstractionMerger.class.js");
    Std.all.Tester = Std.classes.Tester = $compiler.inject.source("./apis/testing/Tester/Tester.class.js");
    Std.all.Progresser = Std.classes.Progresser = $compiler.inject.source("./apis/debug/Progresser/Progresser.class.js");
    Std.all.Randomizer = Std.classes.Randomizer = $compiler.inject.source("./apis/random/Randomizer/Randomizer.class.js");
    Std.all.AnsiProfiles = Std.classes.AnsiProfiles = $compiler.inject.source("./apis/console/Ansi/AnsiProfiles.class.js");
    Std.all.GlobUtils = Std.classes.GlobUtils = $compiler.inject.source("./apis/files/GlobUtils/GlobUtils.class.js");
  }
  Wave_6_Views_system: {
    External_Vue2_js: {
      if(typeof window === "undefined") break External_Vue2_js;
      if(typeof Vue2 !== "undefined") break External_Vue2_js;
      Std.externals.Vue2 = globalThis.Vue2 = $compiler.inject.plain("@/src/www/external/vue2/vue2.js");
      $compiler.inject.source("./apis/views/directives/v-focus.directive.js");
    }
    Std.all.ViewsRegistry = Std.classes.ViewsRegistry = $compiler.inject.source("./apis/views/ViewsRegistry/ViewsRegistry.class.js");
    Std.all.ViewTraitsRegistry = Std.classes.ViewTraitsRegistry = $compiler.inject.source("./apis/views/ViewTraitsRegistry/ViewTraitsRegistry.class.js");
    Std.all.ViewsStaticMerger = Std.classes.ViewsStaticMerger = $compiler.inject.source("./apis/merge/ViewsStaticMerger/ViewsStaticMerger.class.js");
    Std.all.DynamicView = Std.views.DynamicView = $compiler.inject.source("./apis/views/containers/DynamicView/DynamicView.object.js");
    Std.all.ContextualView = Std.views.ContextualView = $compiler.inject.source("./apis/views/containers/ContextualView/ContextualView.object.js");
    Std.all.TabbedView = Std.views.TabbedView = $compiler.inject.source("./apis/views/containers/TabbedView/TabbedView.object.js");
    Std.all.ToastPort = Std.views.ToastPort = $compiler.inject.source("./apis/views/toasts/ToastPort/ToastPort.object.js");
    Std.all.ToastView = Std.views.ToastView = $compiler.inject.source("./apis/views/toasts/ToastView/ToastView.object.js");
    Std.all.Breadcrumb = Std.views.Breadcrumb = $compiler.inject.source("./apis/views/breadcrumb/Breadcrumb/Breadcrumb.object.js");
  }
  Wave_7_Types_system: {
    Std.all.TypesParser = Std.objects.TypesParser = Std.parsers.typeslang = $compiler.inject.source("./apis/types/TypesParser/TypesParser.object.js");
    Std.all.ValidationMemoryInterface = Std.interfaces.ValidationMemoryInterface = $compiler.inject.source("./apis/types/TypesValidator/ValidationMemory/ValidationMemoryInterface.interface.js");
    Std.all.ValidationMemory = Std.interfaces.ValidationMemory = $compiler.inject.source("./apis/types/TypesValidator/ValidationMemory/ValidationMemory.class.js");
    Componente_base_para_los_forms_tiene_prioridad: {
      Std.all.TypesFormPrototype = Std.views.TypesFormPrototype = $compiler.inject.source("./apis/forms/types/mixins/TypesFormPrototype/TypesFormPrototype.object.js");
      Std.all.TypesRegistry = Std.classes.TypesRegistry = $compiler.inject.source("./apis/types/TypesRegistry/TypesRegistry.class.js");
    }
    Std.all.TypesValidatorInterface = Std.interfaces.TypesValidatorInterface = $compiler.inject.source("./apis/types/TypesValidator/TypesValidatorInterface.interface.js");
    Std.all.TypesValidator = Std.classes.TypesValidator = $compiler.inject.source("./apis/types/TypesValidator/TypesValidator.class.js");
    Std.all.Domer = Std.classes.Domer = $compiler.inject.source("./apis/dom/Domer/Domer.class.js");
    Std.all.EventDelegator = Std.classes.EventDelegator = $compiler.inject.source("./apis/dom/EventDelegator/EventDelegator.class.js");
    
  }
  Wave_8_Filesystem: {
    Std.all.NodejsFilesystem = Std.classes.NodejsFilesystem = $compiler.inject.source("./apis/files/NodejsFilesystem/NodejsFilesystem.class.js");
    Std.all.IdbCrud = Std.classes.IdbCrud = $compiler.inject.source("./apis/indexeddb/IdbCrud/IdbCrud.class.js");
    Std.all.IdbFilesystem = Std.classes.IdbFilesystem = $compiler.inject.source("./apis/files/IdbFilesystem/IdbFilesystem.class.js");
    Std.all.makeFunctionByProperties = Std.functions.makeFunctionByProperties = $compiler.inject.source("@/src/Std/apis/reflection/makeFunctionByProperties/makeFunctionByProperties.function.js");
    Std.all.FilesystemButtonsArea = Std.views.FilesystemButtonsArea = $compiler.inject.source("./apis/files/views/FilesystemButtonsArea/FilesystemButtonsArea.object.js");
    Std.all.FilesystemView = Std.views.FilesystemView = $compiler.inject.source("./apis/files/views/FilesystemView/FilesystemView.object.js");
    Std.all.FilesystemExplorer = Std.views.FilesystemExplorer = $compiler.inject.source("./apis/files/views/FilesystemExplorer/FilesystemExplorer.object.js");
    Std.all.LocationBar = Std.views.LocationBar = $compiler.inject.source("./apis/files/views/LocationBar/LocationBar.object.js");
  }
  Wave_9_Abstractions: {
    Std.all.AbstractionUtils = Std.classes.AbstractionUtils = $compiler.inject.source("./apis/abstraction/AbstractionUtils/AbstractionUtils.class.js");
  }
  Wave_10_Database: {

  }
  Wave_11_Operative_system: {
    Std.all.CmdFormatter = Std.classes.CmdFormatter = $compiler.inject.source("./apis/os/cmd/CmdFormatter/CmdFormatter.class.js");
    Std.all.ProcessUtils = Std.classes.ProcessUtils = $compiler.inject.source("./apis/os/process/ProcessUtils.class.js");
    Std.all.ThreadInterface = Std.interfaces.ThreadInterface = $compiler.inject.source("./apis/os/threads/ThreadInterface/ThreadInterface.interface.js");
    Std.all.Thread = Std.classes.Thread = $compiler.inject.source("./apis/os/threads/Thread/Thread.class.js");
    Std.all.requireNewly = Std.functions.requireNewly = $compiler.inject.source("./apis/os/function.requireNewly.js");
    Std.all.LauncherView = Std.views.LauncherView = $compiler.inject.source("./apis/application/Launcher/LauncherView.object.js");
    Std.all.ErudaStarter = Std.classes.ErudaStarter = $compiler.inject.source("./apis/web-console/ErudaStarter.class.js");
    Std.all.WebConsoleStarter = Std.classes.WebConsoleStarter = $compiler.inject.source("./apis/web-console/WebConsoleStarter.class.js");
    
  }

  Wave_13_Errors: {
    Std.all.ErrorViewer = Std.views.ErrorViewer = $compiler.inject.source("./apis/errors/ErrorViewer/ErrorViewer.object.js");
  }

  Wave_14_View_traits: {
    Std.objects.ViewTraits.CachedRefs = $compiler.inject.source("./apis/views/traits/CachedRefs.object.js");
    Std.objects.ViewTraits.LoadControlResource = $compiler.inject.source("./apis/views/traits/LoadControlResource.object.js");
  }

  Wave_15_Dialogs: {
    Std.all.DialogsFactory = Std.classes.DialogsFactory = $compiler.inject.source("./apis/views/dialogs/DialogsFactory/DialogsFactory.class.js");
    Std.all.Dialogs = Std.classes.Dialogs = $compiler.inject.source("./apis/views/dialogs/Dialogs/Dialogs.class.js");
    Std.all.DialogView = Std.views.DialogView = $compiler.inject.source("./apis/views/dialogs/DialogView/DialogView.object.js");
    Std.all.DialogsTree = Std.views.DialogsTree = $compiler.inject.source("./apis/views/dialogs/DialogsTree/DialogsTree.object.js");
    Std.all.DialogsTreeNode = Std.views.DialogsTreeNode = $compiler.inject.source("./apis/views/dialogs/DialogsTreeNode/DialogsTreeNode.object.js");
    Std.all.DialogsPort = Std.views.DialogsPort = $compiler.inject.source("./apis/views/dialogs/DialogsPort/DialogsPort.object.js");
    Std.all.DialogsTester = Std.views.DialogsTester = $compiler.inject.source("./apis/views/dialogs/DialogsTester/DialogsTester.object.js");
  }

  Wave_16_Controls: {
    Std.all.DynamicControl = Std.views.DynamicControl = $compiler.inject.source("./apis/forms/controls/DynamicControl/DynamicControl.object.js");
  }

  Wave_17_Forms_and_types: {
    Std.all.TypesFormAndOperation = Std.views.TypesFormAndOperation = $compiler.inject.source("./apis/forms/types/TypesFormAndOperation/TypesFormAndOperation.object.js");
    Std.all.TypesFormArrayType = Std.views.TypesFormArrayType = $compiler.inject.source("./apis/forms/types/TypesFormArrayType/TypesFormArrayType.object.js");
    Std.all.TypesFormClassType = Std.views.TypesFormClassType = $compiler.inject.source("./apis/forms/types/TypesFormClassType/TypesFormClassType.object.js");
    Std.all.TypesFormFactoryType = Std.views.TypesFormFactoryType = $compiler.inject.source("./apis/forms/types/TypesFormFactoryType/TypesFormFactoryType.object.js");
    Std.all.TypesFormImport = Std.views.TypesFormImport = $compiler.inject.source("./apis/forms/types/TypesFormImport/TypesFormImport.object.js");
    Std.all.TypesFormNode = Std.views.TypesFormNode = $compiler.inject.source("./apis/forms/types/TypesFormNode/TypesFormNode.object.js");
    Std.all.TypesFormObjectType = Std.views.TypesFormObjectType = $compiler.inject.source("./apis/forms/types/TypesFormObjectType/TypesFormObjectType.object.js");
    Std.all.TypesFormOrOperation = Std.views.TypesFormOrOperation = $compiler.inject.source("./apis/forms/types/TypesFormOrOperation/TypesFormOrOperation.object.js");
    Std.all.TypesFormScript = Std.views.TypesFormScript = $compiler.inject.source("./apis/forms/types/TypesFormScript/TypesFormScript.object.js");
    Std.all.TypesFormSpreadedList = Std.views.TypesFormSpreadedList = $compiler.inject.source("./apis/forms/types/TypesFormSpreadedList/TypesFormSpreadedList.object.js");
    Std.all.TypesFormTypeId = Std.views.TypesFormTypeId = $compiler.inject.source("./apis/forms/types/TypesFormTypeId/TypesFormTypeId.object.js");
    Std.all.TypesFormTypeLabel = Std.views.TypesFormTypeLabel = $compiler.inject.source("./apis/forms/types/TypesFormTypeLabel/TypesFormTypeLabel.object.js");
    // Std.all.ControlForTypeExpression = Std.views.ControlForTypeExpression = $ compiler.inject.source("./apis/forms/controls/ControlForTypeExpression/ControlForTypeExpression.object.js");
  }

  Wave_18_Calendar: {
    Std.all.ScriptMemory = Std.classes.ScriptMemory = $compiler.inject.source("./apis/es06/JsTransformer/ScriptMemory/ScriptMemory.class.js");
    Std.all.CalendarExplorer1 = Std.views.CalendarExplorer1 = $compiler.inject.source("@/src/www/modules/Std/apis/calendar/CalendarAPI/views/CalendarExplorer1/CalendarExplorer1.object.js");
  }

  Wave_19_Graphics: {
    Std.functions.CielabColorConverter = Std.objects.CielabColorConverter = $compiler.inject.source("./apis/graphics/colors/scale/CielabColorConverter/CielabColorConverter.class.js");
    Std.all.Icon = Std.views.Icon = $compiler.inject.source("./apis/views/images/Icon/Icon.object.js");
  }

  Wave_20_Development: {
    Std.all.LoremIpsum = Std.views.LoremIpsum = $compiler.inject.source("./apis/views/development/LoremIpsum/LoremIpsum.object.js");
  }

  Wave_21_Background: {
    Std.all.ApplicationBackgroundWidget = Std.views.ApplicationBackgroundWidget = $compiler.inject.source("./apis/views/background/ApplicationBackgroundWidget/ApplicationBackgroundWidget.object.js");
    Std.all.ApplicationBackgroundConfigurer = Std.views.ApplicationBackgroundConfigurer = $compiler.inject.source("./apis/views/background/ApplicationBackgroundConfigurer/ApplicationBackgroundConfigurer.object.js");
  }

  Wave_22_Modules: {
    Std.all.ModuleLoader = Std.classes.ModuleLoader = $compiler.inject.source("./apis/modules/ModuleLoader/ModuleLoader.class.js");
  }

  Wave_23_Communications: {
    // $ compiler.inject.source("./apis/communication/api.js");
    Std.all.DevServer = Std.classes.DevServer = $compiler.inject.source("./apis/communication/DevServer/DevServer.class.js");
  }

  Wave_24_Syntax_highlighter: {
    Std.all.SyntaxHighlighter = Std.classes.SyntaxHighlighter = $compiler.inject.source("./apis/syntax-highlight/SyntaxHighlighter/SyntaxHighlighter.class.js");
  }

  Wave_25_Javascript_parsing_and_transforming: {
    Std.all.JsTransformer = Std.classes.JsTransformer = $compiler.inject.source("./apis/es06/JsTransformer/JsTransformer.class.js");
  }

  Wave_26_Universal_units: {
    try {
      Std.all.CommonFormatParserL1 = Std.parsers.CommonFormatParserL1 = $compiler.inject.plainModule("@/src/Std/apis/parser/CommonFormatParserL1/CommonFormatParserL1.pegjs.dist.js");
    } catch(error) {
      console.error(error);
    }
  }

  Wave_27_Speech_and_text: {
    Std.all.talkLongText = Std.functions.talkLongText = $compiler.inject.source("./apis/speech/function.talkLongText.js");
    Std.all.talkRaw = Std.functions.talkRaw = $compiler.inject.source("./apis/speech/function.talkRaw.js");
    Std.all.Speecher = Std.classes.Speecher = $compiler.inject.source("./apis/speech/Speecher/Speecher.class.js");
    Std.all.SpeechView = Std.views.SpeechView = $compiler.inject.source("./apis/speech/views/SpeechViewer/SpeechViewer.object.js");
  }

  Wave_28_Markdown: {
    Std.all.Markdowner = Std.classes.Markdowner = $compiler.inject.source("./apis/parser/Markdowner/Markdowner.class.js");
    Std.all.talkRaw = Std.classes.talkRaw = $compiler.inject.source("./apis/speech/function.talkRaw.js");
  }

  Wave_95_Application_starter: {
    Std.all.Launcher = Std.classes.Launcher = $compiler.inject.source("./apis/application/Launcher/Launcher.class.js");
    Std.all.FixedArea = Std.views.FixedArea = $compiler.inject.source("./apis/application/FixedArea/FixedArea.object.js");
    Std.all.FixedPanel = Std.views.FixedPanel = $compiler.inject.source("./apis/application/FixedPanel/FixedPanel.object.js");
    Std.all.FixedPanels = Std.views.FixedPanels = $compiler.inject.source("./apis/application/FixedPanels/FixedPanels.object.js");
    Std.all.StdAppType1 = Std.views.StdAppType1 = $compiler.inject.source("./apis/application/StdAppType1/StdAppType1.object.js");
    Std.all.ApplicationStarter = Std.classes.ApplicationStarter = $compiler.inject.source("./apis/application/ApplicationStarter/ApplicationStarter.class.js");
  }



  return Std;

})()