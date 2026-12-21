require 'xcodeproj'

project_path = 'App.xcodeproj'
project = Xcodeproj::Project.open(project_path)

target_name = 'LichVietWidgetExtension'
if project.targets.any? { |t| t.name == target_name }
  puts "[Widget] Target #{target_name} already exists, skipping."
  exit 0
end

app_target = project.targets.find { |t| t.name == 'App' }
raise "Main target 'App' not found!" unless app_target

widget_target = project.new_target(:app_extension, target_name, :ios, '16.0', nil, :swift)
widget_group = project.main_group.new_group('LichVietWidget', 'LichVietWidget')

['LunarEngine.swift', 'LichVietWidget.swift'].each do |file_name|
  file_ref = widget_group.new_file(file_name)
  widget_target.source_build_phase.add_file_reference(file_ref)
end
widget_group.new_file('Info.plist')

widget_target.build_configurations.each do |config|
  s = config.build_settings
  s['PRODUCT_BUNDLE_IDENTIFIER'] = 'vn.lichviet.giale.LichVietWidget'
  s['PRODUCT_NAME'] = '$(TARGET_NAME)'
  s['INFOPLIST_FILE'] = 'LichVietWidget/Info.plist'
  s['MARKETING_VERSION'] = '1.0'
  s['CURRENT_PROJECT_VERSION'] = '1'
  s['SWIFT_VERSION'] = '5.0'
  s['IPHONEOS_DEPLOYMENT_TARGET'] = '16.0'
  s['TARGETED_DEVICE_FAMILY'] = '1,2'
  s['SKIP_INSTALL'] = 'YES'
  s['GENERATE_INFOPLIST_FILE'] = 'NO'
  s['APPLICATION_EXTENSION_API_ONLY'] = 'YES'
  s['LD_RUNPATH_SEARCH_PATHS'] = ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks']
  s['CODE_SIGNING_ALLOWED'] = 'NO'
  s['CODE_SIGNING_REQUIRED'] = 'NO'
  s['CODE_SIGN_STYLE'] = 'Manual'
end

# Link WidgetKit & SwiftUI system frameworks
['WidgetKit', 'SwiftUI'].each do |fw|
  ref = project.frameworks_group.new_file("System/Library/Frameworks/#{fw}.framework", :sdk_root)
  widget_target.frameworks_build_phase.add_file_reference(ref, true)
end

# Add dependency and Embed App Extensions phase to main App target
app_target.add_dependency(widget_target)
embed_phase = app_target.new_copy_files_build_phase('Embed Foundation Extensions')
embed_phase.dst_subfolder_spec = '13' # PlugIns
embed_phase.dst_path = ''
build_file = embed_phase.add_file_reference(widget_target.product_reference)
build_file.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }

project.save
puts "[Widget] Added #{target_name} (Home + Lock Screen WidgetKit) to App.xcodeproj successfully!"
